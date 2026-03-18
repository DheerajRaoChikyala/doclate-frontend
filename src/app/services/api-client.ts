/**
 * api-client.ts — Centralized API client for Doclate Django backend.
 *
 * Handles:
 * - JWT token management (login, refresh, storage)
 * - snake_case ↔ camelCase field mapping
 * - All REST endpoints: documents, templates, folders, export, signing, auth
 * - Paginated list responses
 *
 * Backend: Django REST Framework at http://localhost:8000/api/v1/
 */

import type { Document, VersionEntry, Template, Folder } from "../data/mock-data";

// ─────────────────────────────────────────────────────────────────────────────
// Config
// ─────────────────────────────────────────────────────────────────────────────

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

// ─────────────────────────────────────────────────────────────────────────────
// Token management
// ─────────────────────────────────────────────────────────────────────────────

const TOKEN_KEY = "doclate_access_token";
const REFRESH_KEY = "doclate_refresh_token";

export function getAccessToken(): string | null {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
}

export function getRefreshToken(): string | null {
  try { return localStorage.getItem(REFRESH_KEY); } catch { return null; }
}

export function setTokens(access: string, refresh: string): void {
  try {
    localStorage.setItem(TOKEN_KEY, access);
    localStorage.setItem(REFRESH_KEY, refresh);
  } catch { /* SSR / incognito */ }
}

export function clearTokens(): void {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
  } catch { /* ignore */ }
}

export function isAuthenticated(): boolean {
  return !!getAccessToken();
}

// ─────────────────────────────────────────────────────────────────────────────
// Case conversion utilities
// ─────────────────────────────────────────────────────────────────────────────

/** snake_case → camelCase */
function toCamel(s: string): string {
  return s.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
}

/** camelCase → snake_case */
function toSnake(s: string): string {
  return s.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
}

/** Recursively convert all keys in an object from snake_case to camelCase */
function keysToCamel(obj: unknown): unknown {
  if (Array.isArray(obj)) return obj.map(keysToCamel);
  if (obj !== null && typeof obj === "object" && !(obj instanceof Date)) {
    return Object.fromEntries(
      Object.entries(obj as Record<string, unknown>).map(([k, v]) => [toCamel(k), keysToCamel(v)])
    );
  }
  return obj;
}

/** Recursively convert all keys in an object from camelCase to snake_case */
function keysToSnake(obj: unknown): unknown {
  if (Array.isArray(obj)) return obj.map(keysToSnake);
  if (obj !== null && typeof obj === "object" && !(obj instanceof Date)) {
    return Object.fromEntries(
      Object.entries(obj as Record<string, unknown>).map(([k, v]) => [toSnake(k), keysToSnake(v)])
    );
  }
  return obj;
}

// ─────────────────────────────────────────────────────────────────────────────
// Core fetch wrapper
// ─────────────────────────────────────────────────────────────────────────────

interface FetchOptions {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
  /** Skip automatic snake→camel conversion on response */
  rawResponse?: boolean;
  /** Skip adding auth header */
  noAuth?: boolean;
}

class ApiError extends Error {
  status: number;
  data: unknown;
  constructor(status: number, data: unknown) {
    super(`API Error ${status}`);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

let isRefreshing = false;
let refreshQueue: Array<{ resolve: (token: string) => void; reject: (err: Error) => void }> = [];

async function refreshAccessToken(): Promise<string> {
  const refresh = getRefreshToken();
  if (!refresh) throw new Error("No refresh token");

  const res = await fetch(`${API_BASE}/auth/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });

  if (!res.ok) {
    clearTokens();
    throw new Error("Token refresh failed");
  }

  const data = await res.json();
  setTokens(data.access, refresh);
  return data.access;
}

async function getValidToken(): Promise<string | null> {
  const token = getAccessToken();
  if (!token) return null;

  // Check if token is expired (JWT payload is base64-encoded in part 2)
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    const exp = payload.exp * 1000; // seconds → ms
    const now = Date.now();
    // If token expires within 30 seconds, refresh it
    if (exp - now < 30_000) {
      if (isRefreshing) {
        // Wait for the in-flight refresh
        return new Promise((resolve, reject) => {
          refreshQueue.push({ resolve, reject });
        });
      }
      isRefreshing = true;
      try {
        const newToken = await refreshAccessToken();
        refreshQueue.forEach((q) => q.resolve(newToken));
        return newToken;
      } catch (err) {
        refreshQueue.forEach((q) => q.reject(err as Error));
        throw err;
      } finally {
        isRefreshing = false;
        refreshQueue = [];
      }
    }
  } catch {
    // If we can't parse the token, use it as-is
  }

  return token;
}

async function apiFetch<T = unknown>(path: string, options: FetchOptions = {}): Promise<T> {
  const { method = "GET", body, headers = {}, rawResponse = false, noAuth = false } = options;

  const reqHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...headers,
  };

  if (!noAuth) {
    const token = await getValidToken();
    if (token) {
      reqHeaders["Authorization"] = `Bearer ${token}`;
    }
  }

  const url = path.startsWith("http") ? path : `${API_BASE}${path}`;

  const fetchOpts: RequestInit = { method, headers: reqHeaders };

  if (body !== undefined) {
    fetchOpts.body = JSON.stringify(keysToSnake(body));
  }

  const res = await fetch(url, fetchOpts);

  // Handle 204 No Content
  if (res.status === 204) return undefined as T;

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    // If 401 and we have a refresh token, try once
    if (res.status === 401 && !noAuth && getRefreshToken()) {
      try {
        await refreshAccessToken();
        return apiFetch(path, options); // retry once
      } catch {
        clearTokens();
        throw new ApiError(401, data);
      }
    }
    throw new ApiError(res.status, data);
  }

  return (rawResponse ? data : keysToCamel(data)) as T;
}

// ─────────────────────────────────────────────────────────────────────────────
// Paginated response type
// ─────────────────────────────────────────────────────────────────────────────

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

/** Fetch all pages from a paginated endpoint */
async function fetchAllPages<T>(path: string): Promise<T[]> {
  const firstPage = await apiFetch<PaginatedResponse<T>>(path);
  let results = firstPage.results;

  if (firstPage.next) {
    // Fetch remaining pages concurrently
    const totalPages = Math.ceil(firstPage.count / results.length);
    const pagePromises: Promise<PaginatedResponse<T>>[] = [];
    for (let page = 2; page <= totalPages; page++) {
      const separator = path.includes("?") ? "&" : "?";
      pagePromises.push(apiFetch<PaginatedResponse<T>>(`${path}${separator}page=${page}`));
    }
    const pages = await Promise.all(pagePromises);
    for (const p of pages) {
      results = results.concat(p.results);
    }
  }

  return results;
}

// ─────────────────────────────────────────────────────────────────────────────
// Backend → Frontend field mapping
// ─────────────────────────────────────────────────────────────────────────────
// The keysToCamel utility handles most fields automatically:
//   doc_id → docId, updated_at → updatedAt, owner_avatar → ownerAvatar, etc.
// Some fields need extra mapping because the backend uses different names:

function mapDocumentFromApi(raw: Record<string, unknown>): Document {
  const d = raw as Record<string, unknown>;
  return {
    id: d.id as string,
    docId: d.docId as string,
    title: d.title as string,
    category: (d.category as string) || "Finance",
    status: d.status as Document["status"],
    version: d.version as number,
    updatedAt: formatDate(d.updatedAt as string),
    owner: typeof d.owner === "string" ? d.owner : (d.owner as Record<string, string>)?.username || "",
    ownerAvatar: (d.ownerAvatar as string) || "",
    projectName: d.projectName as string | undefined,
    templateName: d.templateName as string | undefined,
    sha256: d.sha256 as string | undefined,
    issuedAt: d.issuedAt as string | undefined,
    locked: (d.locked as boolean) || false,
    starred: (d.starred as boolean) || false,
    tags: (d.tags as string[]) || [],
    folderId: (d.folderId as string | null) ?? undefined,
    editorMode: d.editorMode as Document["editorMode"],
    sourceFile: d.sourceFile as string | undefined,
    importedFrom: d.importedFrom as string | undefined,
    versionHistory: Array.isArray(d.versionHistory)
      ? (d.versionHistory as VersionEntry[]).map((v) => ({
          version: v.version,
          status: v.status,
          updatedAt: formatDate(v.updatedAt),
          actor: v.actor,
          note: v.note,
          sha256: v.sha256,
        }))
      : [],
  };
}

function mapTemplateFromApi(raw: Record<string, unknown>): Template {
  const t = raw as Record<string, unknown>;
  return {
    id: t.id as string,
    name: t.name as string,
    category: (t.category as string) || "",
    pack: t.pack as string | undefined,
    estimatedTime: (t.estimatedTime as string) || "",
    requiredFields: (t.requiredFields as number) || 0,
    badges: (t.badges as string[]) || [],
    version: (t.version as string) || "1.0",
    updatedAt: formatDate(t.updatedAt as string),
    description: (t.description as string) || "",
    preparedBy: (t.preparedBy as string) || "",
    preparedFor: (t.preparedFor as string) || "",
    summary: (t.summary as string) || "",
  };
}

function mapFolderFromApi(raw: Record<string, unknown>): Folder {
  const f = raw as Record<string, unknown>;
  return {
    id: f.id as string,
    name: f.name as string,
    color: (f.color as string) || "indigo",
    parentId: (f.parentId as string | null) ?? null,
    createdAt: formatDate(f.createdAt as string),
    updatedAt: formatDate(f.updatedAt as string),
    description: f.description as string | undefined,
  };
}

/** Format ISO datetime to YYYY-MM-DD for frontend consistency */
function formatDate(iso: string | undefined | null): string {
  if (!iso) return new Date().toISOString().split("T")[0];
  return iso.split("T")[0];
}

// ─────────────────────────────────────────────────────────────────────────────
// Auth API
// ─────────────────────────────────────────────────────────────────────────────

export const authApi = {
  /** Login with username/email + password → returns JWT tokens */
  async login(username: string, password: string): Promise<{ access: string; refresh: string }> {
    const data = await apiFetch<{ access: string; refresh: string }>("/auth/token/", {
      method: "POST",
      body: { username, password },
      noAuth: true,
    });
    setTokens(data.access, data.refresh);
    return data;
  },

  /** Register a new user */
  async register(payload: {
    username: string;
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
  }): Promise<unknown> {
    return apiFetch("/accounts/register/", {
      method: "POST",
      body: payload,
      noAuth: true,
    });
  },

  /** Get current user profile */
  async me(): Promise<Record<string, unknown>> {
    return apiFetch("/accounts/me/");
  },

  /** Logout — clear local tokens */
  logout(): void {
    clearTokens();
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Documents API
// ─────────────────────────────────────────────────────────────────────────────

export const documentsApi = {
  /** List all documents (fetches all pages) */
  async list(): Promise<Document[]> {
    const raw = await fetchAllPages<Record<string, unknown>>("/documents/");
    return raw.map(mapDocumentFromApi);
  },

  /** Get a single document by ID */
  async get(id: string): Promise<Document> {
    const raw = await apiFetch<Record<string, unknown>>(`/documents/${id}/`);
    return mapDocumentFromApi(raw);
  },

  /** Create a new document from template */
  async create(templateId: string, title: string): Promise<Document> {
    const raw = await apiFetch<Record<string, unknown>>("/documents/", {
      method: "POST",
      body: { templateId: templateId === "blank" ? "" : templateId, title },
    });
    return mapDocumentFromApi(raw);
  },

  /** Update document fields (partial) */
  async update(id: string, data: Partial<Document>): Promise<Document> {
    const raw = await apiFetch<Record<string, unknown>>(`/documents/${id}/`, {
      method: "PATCH",
      body: data,
    });
    return mapDocumentFromApi(raw);
  },

  /** Delete a document */
  async delete(id: string): Promise<void> {
    await apiFetch(`/documents/${id}/`, { method: "DELETE" });
  },

  /** Duplicate a document */
  async duplicate(id: string): Promise<Document> {
    const raw = await apiFetch<Record<string, unknown>>(`/documents/${id}/duplicate/`, {
      method: "POST",
    });
    return mapDocumentFromApi(raw);
  },

  /** Archive a document */
  async archive(id: string): Promise<Document> {
    const raw = await apiFetch<Record<string, unknown>>(`/documents/${id}/archive/`, {
      method: "POST",
    });
    return mapDocumentFromApi(raw);
  },

  /** Restore an archived document */
  async restore(id: string): Promise<Document> {
    const raw = await apiFetch<Record<string, unknown>>(`/documents/${id}/restore/`, {
      method: "POST",
    });
    return mapDocumentFromApi(raw);
  },

  /** Lock a document */
  async lock(id: string): Promise<void> {
    await apiFetch(`/documents/${id}/lock/`, { method: "POST" });
  },

  /** Unlock a document */
  async unlock(id: string): Promise<void> {
    await apiFetch(`/documents/${id}/unlock/`, { method: "POST" });
  },

  /** Star a document */
  async star(id: string): Promise<void> {
    await apiFetch(`/documents/${id}/star/`, { method: "POST" });
  },

  /** Unstar a document */
  async unstar(id: string): Promise<void> {
    await apiFetch(`/documents/${id}/unstar/`, { method: "POST" });
  },

  /** Send to review */
  async sendToReview(id: string): Promise<Document> {
    const raw = await apiFetch<Record<string, unknown>>(`/documents/${id}/send-to-review/`, {
      method: "POST",
    });
    return mapDocumentFromApi(raw);
  },

  /** Send to signing */
  async sendToSigning(id: string): Promise<Document> {
    const raw = await apiFetch<Record<string, unknown>>(`/documents/${id}/send-to-signing/`, {
      method: "POST",
    });
    return mapDocumentFromApi(raw);
  },

  /** Revoke a document */
  async revoke(id: string): Promise<Document> {
    const raw = await apiFetch<Record<string, unknown>>(`/documents/${id}/revoke/`, {
      method: "POST",
    });
    return mapDocumentFromApi(raw);
  },

  /** Create a new version */
  async createVersion(id: string): Promise<Document> {
    const raw = await apiFetch<Record<string, unknown>>(`/documents/${id}/create-version/`, {
      method: "POST",
    });
    return mapDocumentFromApi(raw);
  },

  /** Save editor state (canvas_data, structure, enabled_blocks, added_block_ids) */
  async saveEditorState(
    id: string,
    state: {
      canvasData?: Record<string, unknown>;
      structure?: unknown[];
      enabledBlocks?: string[];
      addedBlockIds?: string[];
    }
  ): Promise<void> {
    await apiFetch(`/documents/${id}/editor-state/`, {
      method: "PATCH",
      body: state,
    });
  },

  /** Move document to a folder */
  async moveToFolder(id: string, folderId: string | null): Promise<void> {
    await apiFetch(`/documents/${id}/move-to-folder/`, {
      method: "POST",
      body: { folderId },
    });
  },

  /** Add a tag */
  async addTag(id: string, tag: string): Promise<void> {
    await apiFetch(`/documents/${id}/tags/`, {
      method: "POST",
      body: { action: "add", tag },
    });
  },

  /** Remove a tag */
  async removeTag(id: string, tag: string): Promise<void> {
    await apiFetch(`/documents/${id}/tags/`, {
      method: "POST",
      body: { action: "remove", tag },
    });
  },

  /** Bulk operations */
  async bulkDelete(ids: string[]): Promise<void> {
    await apiFetch("/documents/bulk/", {
      method: "POST",
      body: { action: "delete", ids },
    });
  },

  async bulkArchive(ids: string[]): Promise<void> {
    await apiFetch("/documents/bulk/", {
      method: "POST",
      body: { action: "archive", ids },
    });
  },

  async bulkMoveToFolder(ids: string[], folderId: string | null): Promise<void> {
    await apiFetch("/documents/bulk/", {
      method: "POST",
      body: { action: "move_to_folder", ids, folderId },
    });
  },

  /** Import a document (multipart upload) */
  async import(file: File, templateName: string, tags?: string[], folderId?: string | null): Promise<Document> {
    const token = await getValidToken();
    const formData = new FormData();
    formData.append("file", file);
    formData.append("template_name", templateName);
    if (tags?.length) formData.append("tags", JSON.stringify(tags));
    if (folderId) formData.append("folder_id", folderId);

    const res = await fetch(`${API_BASE}/documents/import/`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });

    if (!res.ok) throw new ApiError(res.status, await res.json().catch(() => null));
    const raw = await res.json();
    return mapDocumentFromApi(keysToCamel(raw) as Record<string, unknown>);
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Templates API
// ─────────────────────────────────────────────────────────────────────────────

export const templatesApi = {
  /** List all templates */
  async list(): Promise<Template[]> {
    const raw = await fetchAllPages<Record<string, unknown>>("/templates/");
    return raw.map(mapTemplateFromApi);
  },

  /** Get a single template with block definitions */
  async get(id: string): Promise<Template & { blocks?: unknown[]; defaultStructure?: unknown; defaultCanvasData?: unknown }> {
    const raw = await apiFetch<Record<string, unknown>>(`/templates/${id}/`);
    return mapTemplateFromApi(raw) as Template & { blocks?: unknown[]; defaultStructure?: unknown; defaultCanvasData?: unknown };
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Folders API
// ─────────────────────────────────────────────────────────────────────────────

export const foldersApi = {
  /** List all folders */
  async list(): Promise<Folder[]> {
    const raw = await fetchAllPages<Record<string, unknown>>("/documents/folders/");
    return raw.map(mapFolderFromApi);
  },

  /** Create a folder */
  async create(name: string, parentId?: string | null, color?: string): Promise<Folder> {
    const raw = await apiFetch<Record<string, unknown>>("/documents/folders/", {
      method: "POST",
      body: { name, parentId: parentId ?? null, color: color || "indigo" },
    });
    return mapFolderFromApi(raw);
  },

  /** Update a folder */
  async update(id: string, data: Partial<{ name: string; color: string; parentId: string | null }>): Promise<Folder> {
    const raw = await apiFetch<Record<string, unknown>>(`/documents/folders/${id}/`, {
      method: "PATCH",
      body: data,
    });
    return mapFolderFromApi(raw);
  },

  /** Delete a folder */
  async delete(id: string): Promise<void> {
    await apiFetch(`/documents/folders/${id}/`, { method: "DELETE" });
  },

  /** Copy a folder (with contents) */
  async copy(id: string): Promise<Folder> {
    const raw = await apiFetch<Record<string, unknown>>(`/documents/folders/${id}/copy/`, {
      method: "POST",
    });
    return mapFolderFromApi(raw);
  },

  /** Move a folder to a new parent */
  async move(id: string, targetParentId: string | null): Promise<Folder> {
    const raw = await apiFetch<Record<string, unknown>>(`/documents/folders/${id}/move/`, {
      method: "POST",
      body: { parentId: targetParentId },
    });
    return mapFolderFromApi(raw);
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Export API
// ─────────────────────────────────────────────────────────────────────────────

export const exportApi = {
  /** Compute SHA-256 fingerprint for a document */
  async fingerprint(payload: {
    docId: string;
    title: string;
    docType: string;
    canvasData?: Record<string, unknown>;
    issuedAt?: string;
  }): Promise<{ sha256: string; generatedAt: string; contentSnippet: string }> {
    return apiFetch("/export/fingerprint/", {
      method: "POST",
      body: payload,
    });
  },

  /** Generate and download PDF */
  async downloadPdf(docId: string): Promise<Blob> {
    const token = await getValidToken();
    const res = await fetch(`${API_BASE}/export/pdf/${docId}/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    if (!res.ok) throw new ApiError(res.status, null);
    return res.blob();
  },

  /** Issue a document (status → issued, generates fingerprint + version) */
  async issueDocument(docId: string): Promise<Document> {
    const raw = await apiFetch<Record<string, unknown>>(`/export/issue/${docId}/`, {
      method: "POST",
    });
    return mapDocumentFromApi(raw);
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Default export — convenience namespace
// ─────────────────────────────────────────────────────────────────────────────

const api = {
  auth: authApi,
  documents: documentsApi,
  templates: templatesApi,
  folders: foldersApi,
  export: exportApi,
  /** Check if the backend is reachable */
  async healthCheck(): Promise<boolean> {
    try {
      await fetch(`${API_BASE}/templates/`, { method: "HEAD" });
      return true;
    } catch {
      return false;
    }
  },
};

export default api;
export { ApiError };
