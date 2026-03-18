import React, { createContext, useContext, useState, useCallback, useEffect, useRef, type ReactNode } from "react";
import { toast } from "sonner";
import type { Document, VersionEntry, Folder } from "./mock-data";
import { documents as initialDocs } from "./mock-data";
import { templates } from "./mock-data";
import { folders as initialFolders } from "./mock-data";
import { documentsApi, foldersApi, templatesApi, exportApi, isAuthenticated } from "../services/api-client";

export interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: "info" | "success" | "warning";
}

const initialNotifications: Notification[] = [
  { id: "n1", title: "Doclate issued", description: "Tax Invoice - Webcraft Solutions was issued by Priya Sharma", time: "2 hours ago", read: false, type: "success" },
  { id: "n2", title: "Review requested", description: "Purchase Order - Steelworks Ltd needs your review", time: "1 day ago", read: false, type: "warning" },
  { id: "n3", title: "Export completed", description: "PDF export for Bill of Supply is ready to download", time: "3 days ago", read: true, type: "info" },
  { id: "n4", title: "Signing completed", description: "Bill of Supply - GreenLeaf Organics was signed by all parties", time: "6 days ago", read: true, type: "success" },
];

interface AppState {
  documents: Document[];
  notifications: Notification[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  editorFullScreen: boolean;
  setEditorFullScreen: (v: boolean) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  // Document lifecycle
  duplicateDocument: (id: string) => void;
  deleteDocument: (id: string) => void;
  sendToReview: (id: string) => void;
  approveAndIssue: (id: string) => void;
  issueDocument: (id: string) => void;
  sendToSigning: (id: string) => void;
  archiveDocument: (id: string) => void;
  createVersion: (id: string) => void;
  exportDocument: (id: string, format: string) => void;
  createDocumentFromTemplate: (templateId: string, title: string) => string;
  updateDocumentTitle: (id: string, title: string) => void;
  updateDocumentEditorMode: (id: string, mode: "structured" | "canvas") => void;
  // New actions
  restoreDocument: (id: string) => void;
  lockDocument: (id: string) => void;
  unlockDocument: (id: string) => void;
  starDocument: (id: string) => void;
  unstarDocument: (id: string) => void;
  revokeDocument: (id: string) => void;
  moveToProject: (id: string, projectName: string) => void;
  addTag: (id: string, tag: string) => void;
  removeTag: (id: string, tag: string) => void;
  bulkDelete: (ids: string[]) => void;
  bulkArchive: (ids: string[]) => void;
  bulkExport: (ids: string[], format: string) => void;
  importDocument: (fileName: string, templateName: string, tags?: string[], folderId?: string | null, sourceFile?: string) => string;
  // Folder management
  folders: Folder[];
  addFolder: (name: string, parentId?: string | null, color?: string) => string;
  deleteFolder: (id: string) => void;
  renameFolder: (id: string, name: string) => void;
  moveDocumentToFolder: (docId: string, folderId: string | null) => void;
  copyFolder: (id: string) => void;
  moveFolderToFolder: (folderId: string, targetParentId: string | null) => void;
  updateFolderColor: (id: string, color: string) => void;
  bulkMoveToFolder: (docIds: string[], folderId: string | null) => void;
}

// Persist context identity across HMR to prevent "useAppState must be used within AppProvider" errors
const _globalKey = "__DOCLATE_APP_CONTEXT__";
const _g = globalThis as Record<string, unknown>;
const AppContext: React.Context<AppState | null> =
  (_g[_globalKey] as React.Context<AppState | null>) || createContext<AppState | null>(null);
_g[_globalKey] = AppContext;

export function AppProvider({ children }: { children: ReactNode }) {
  const [documents, setDocuments] = useState<Document[]>(initialDocs);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try { return localStorage.getItem("doclate-sidebar-collapsed") === "true"; } catch (_e) { return false; }
  });
  const [editorFullScreen, setEditorFullScreen] = useState(false);
  const [folders, setFolders] = useState<Folder[]>(initialFolders);

  // Persist sidebar collapsed state
  useEffect(() => {
    try { localStorage.setItem("doclate-sidebar-collapsed", String(sidebarCollapsed)); } catch (_e) { /* ignore */ }
  }, [sidebarCollapsed]);

  // ─── Backend data loading ─────────────────────────────────────────────────
  const backendReady = useRef(false);

  useEffect(() => {
    let cancelled = false;

    async function loadFromBackend() {
      try {
        // Try to load documents, folders, and templates from the Django API
        const [apiDocs, apiFolders] = await Promise.all([
          documentsApi.list(),
          foldersApi.list(),
        ]);

        if (cancelled) return;

        if (apiDocs.length > 0 || apiFolders.length > 0) {
          backendReady.current = true;
          if (apiDocs.length > 0) setDocuments(apiDocs);
          if (apiFolders.length > 0) setFolders(apiFolders);
          console.log(`[Doclate] Loaded ${apiDocs.length} docs, ${apiFolders.length} folders from backend`);
        }
      } catch (err) {
        // Backend offline or 401 — fall back to mock data (already loaded)
        console.log("[Doclate] Backend unavailable, using mock data", err);
      }
    }

    loadFromBackend();
    return () => { cancelled = true; };
  }, []);

  /**
   * Fire-and-forget an API call. If it fails, log the error but don't revert
   * local state — keeps the UI snappy with optimistic updates.
   * When the backend is truly critical, callers can await directly instead.
   */
  const fireApi = useCallback((promise: Promise<unknown>, label?: string) => {
    if (!backendReady.current) return;
    promise.catch((err) => {
      console.warn(`[Doclate API] ${label || "call"} failed:`, err);
    });
  }, []);

  const addNotification = useCallback((title: string, description: string, type: Notification["type"] = "info") => {
    const n: Notification = {
      id: `n${Date.now()}`,
      title,
      description,
      time: "just now",
      read: false,
      type,
    };
    setNotifications((prev) => [n, ...prev]);
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const makeVersionEntry = (version: number, status: string, actor: string, note: string, sha256?: string): VersionEntry => ({
    version,
    status,
    updatedAt: new Date().toISOString().split("T")[0],
    actor,
    note,
    sha256,
  });

  const duplicateDocument = useCallback((id: string) => {
    setDocuments((prev) => {
      const doc = prev.find((d) => d.id === id);
      if (!doc) return prev;
      const newDoc: Document = {
        ...doc,
        id: `dup-${Date.now()}`,
        docId: `DOC-2026-${String(prev.length + 1).padStart(3, "0")}`,
        title: `${doc.title} (Copy)`,
        status: "draft",
        version: 1,
        updatedAt: new Date().toISOString().split("T")[0],
        sha256: undefined,
        issuedAt: undefined,
        locked: false,
        starred: false,
        tags: [...(doc.tags || [])],
        versionHistory: [makeVersionEntry(1, "draft", "Priya Sharma", `Duplicated from ${doc.title}`)],
      };
      toast.success("Doclate duplicated", { description: newDoc.title });
      addNotification("Doclate duplicated", `${newDoc.title} created as a draft copy`, "info");
      // Sync to backend — replace optimistic entry with real server response
      fireApi(
        documentsApi.duplicate(id).then((serverDoc) => {
          setDocuments((curr) =>
            curr.map((d) => (d.id === newDoc.id ? serverDoc : d))
          );
        }),
        "duplicate"
      );
      return [...prev, newDoc];
    });
  }, [addNotification, fireApi]);

  const deleteDocument = useCallback((id: string) => {
    setDocuments((prev) => {
      const doc = prev.find((d) => d.id === id);
      if (!doc) return prev;
      toast.success("Doclate deleted", { description: doc.title });
      fireApi(documentsApi.delete(id), "delete");
      return prev.filter((d) => d.id !== id);
    });
  }, [fireApi]);

  const sendToReview = useCallback((id: string) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        toast.success("Sent to review", { description: `${d.title} is now pending approval` });
        addNotification("Sent for review", `${d.title} submitted to Arjun Mehta for review`, "info");
        fireApi(documentsApi.sendToReview(id), "sendToReview");
        return {
          ...d,
          status: "in_review" as const,
          updatedAt: new Date().toISOString().split("T")[0],
          versionHistory: [...(d.versionHistory || []), makeVersionEntry(d.version, "in_review", "Priya Sharma", "Submitted for review")],
        };
      })
    );
  }, [addNotification, fireApi]);

  const approveAndIssue = useCallback((id: string) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const sha = Array.from({ length: 64 }, () => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("");
        toast.success("Doclate approved & issued", { description: `${d.title} is now issued with SHA-256 fingerprint` });
        addNotification("Doclate issued", `${d.title} was approved and issued`, "success");
        // Use export API to issue with real SHA-256 from backend
        fireApi(
          exportApi.issueDocument(d.docId).then((serverDoc) => {
            setDocuments((curr) => curr.map((c) => (c.id === id ? serverDoc : c)));
          }),
          "approveAndIssue"
        );
        return {
          ...d,
          status: "issued" as const,
          version: d.version + 1,
          updatedAt: new Date().toISOString().split("T")[0],
          sha256: sha,
          issuedAt: new Date().toISOString(),
          versionHistory: [...(d.versionHistory || []), makeVersionEntry(d.version + 1, "issued", "Arjun Mehta", "Approved and issued", sha)],
        };
      })
    );
  }, [addNotification, fireApi]);

  const issueDocument = useCallback((id: string) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const sha = Array.from({ length: 64 }, () => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("");
        toast.success("Doclate issued", { description: `${d.title} locked with SHA-256 fingerprint` });
        addNotification("Doclate issued", `${d.title} was issued as v${d.version + 1}`, "success");
        fireApi(
          exportApi.issueDocument(d.docId).then((serverDoc) => {
            setDocuments((curr) => curr.map((c) => (c.id === id ? serverDoc : c)));
          }),
          "issueDocument"
        );
        return {
          ...d,
          status: "issued" as const,
          version: d.version + 1,
          updatedAt: new Date().toISOString().split("T")[0],
          sha256: sha,
          issuedAt: new Date().toISOString(),
          versionHistory: [...(d.versionHistory || []), makeVersionEntry(d.version + 1, "issued", "Priya Sharma", "Issued with SHA-256 fingerprint", sha)],
        };
      })
    );
  }, [addNotification, fireApi]);

  const sendToSigning = useCallback((id: string) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        toast.success("Sent for signing", { description: `${d.title} sent to signing provider` });
        addNotification("Sent for signing", `${d.title} has been sent for e-signing`, "info");
        fireApi(documentsApi.sendToSigning(id), "sendToSigning");
        return {
          ...d,
          status: "signed" as const,
          updatedAt: new Date().toISOString().split("T")[0],
          versionHistory: [...(d.versionHistory || []), makeVersionEntry(d.version, "signed", "Priya Sharma", "Sent for e-signing")],
        };
      })
    );
  }, [addNotification, fireApi]);

  const archiveDocument = useCallback((id: string) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        toast.success("Doclate archived", { description: d.title });
        fireApi(documentsApi.archive(id), "archive");
        return {
          ...d,
          status: "archived" as const,
          updatedAt: new Date().toISOString().split("T")[0],
          versionHistory: [...(d.versionHistory || []), makeVersionEntry(d.version, "archived", "Priya Sharma", "Archived")],
        };
      })
    );
  }, [fireApi]);

  const restoreDocument = useCallback((id: string) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        toast.success("Doclate restored", { description: `${d.title} moved back to Draft` });
        addNotification("Doclate restored", `${d.title} was unarchived`, "info");
        fireApi(documentsApi.restore(id), "restore");
        return {
          ...d,
          status: "draft" as const,
          updatedAt: new Date().toISOString().split("T")[0],
          versionHistory: [...(d.versionHistory || []), makeVersionEntry(d.version, "draft", "Priya Sharma", "Restored from archive")],
        };
      })
    );
  }, [addNotification, fireApi]);

  const createVersion = useCallback((id: string) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        toast.success("New version created", { description: `${d.title} v${d.version + 1}` });
        addNotification("Version created", `${d.title} v${d.version + 1} created as draft`, "info");
        fireApi(documentsApi.createVersion(id), "createVersion");
        return {
          ...d,
          status: "draft" as const,
          version: d.version + 1,
          updatedAt: new Date().toISOString().split("T")[0],
          sha256: undefined,
          issuedAt: undefined,
          locked: false,
          versionHistory: [...(d.versionHistory || []), makeVersionEntry(d.version + 1, "draft", "Priya Sharma", `New version v${d.version + 1} created`)],
        };
      })
    );
  }, [addNotification, fireApi]);

  const revokeDocument = useCallback((id: string) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        toast.success("Doclate revoked", { description: `${d.title} has been revoked and returned to draft` });
        addNotification("Doclate revoked", `${d.title} was revoked`, "warning");
        fireApi(documentsApi.revoke(id), "revoke");
        return {
          ...d,
          status: "draft" as const,
          updatedAt: new Date().toISOString().split("T")[0],
          sha256: undefined,
          issuedAt: undefined,
          locked: false,
          versionHistory: [...(d.versionHistory || []), makeVersionEntry(d.version, "draft", "Priya Sharma", "Doclate revoked — returned to draft")],
        };
      })
    );
  }, [addNotification, fireApi]);

  const lockDocument = useCallback((id: string) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        toast.success("Doclate locked", { description: `${d.title} is now read-only` });
        fireApi(documentsApi.lock(id), "lock");
        return { ...d, locked: true, updatedAt: new Date().toISOString().split("T")[0] };
      })
    );
  }, [fireApi]);

  const unlockDocument = useCallback((id: string) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        toast.success("Doclate unlocked", { description: `${d.title} is now editable` });
        fireApi(documentsApi.unlock(id), "unlock");
        return { ...d, locked: false, updatedAt: new Date().toISOString().split("T")[0] };
      })
    );
  }, [fireApi]);

  const starDocument = useCallback((id: string) => {
    setDocuments((prev) => prev.map((d) => (d.id === id ? { ...d, starred: true } : d)));
    fireApi(documentsApi.star(id), "star");
    toast.success("Starred");
  }, [fireApi]);

  const unstarDocument = useCallback((id: string) => {
    setDocuments((prev) => prev.map((d) => (d.id === id ? { ...d, starred: false } : d)));
    fireApi(documentsApi.unstar(id), "unstar");
    toast.success("Unstarred");
  }, [fireApi]);

  const moveToProject = useCallback((id: string, projectName: string) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        toast.success("Moved to project", { description: `${d.title} → ${projectName}` });
        return { ...d, projectName, updatedAt: new Date().toISOString().split("T")[0] };
      })
    );
  }, []);

  const addTag = useCallback((id: string, tag: string) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const tags = [...(d.tags || [])];
        if (!tags.includes(tag)) tags.push(tag);
        return { ...d, tags };
      })
    );
    fireApi(documentsApi.addTag(id, tag), "addTag");
    toast.success(`Tag "${tag}" added`);
  }, [fireApi]);

  const removeTag = useCallback((id: string, tag: string) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        return { ...d, tags: (d.tags || []).filter((t) => t !== tag) };
      })
    );
    fireApi(documentsApi.removeTag(id, tag), "removeTag");
  }, [fireApi]);

  const exportDocument = useCallback((id: string, format: string) => {
    const doc = documents.find((d) => d.id === id);
    toast.success(`${format.toUpperCase()} export ready`, {
      description: doc ? `${doc.title} exported successfully` : "Document exported",
    });
    addNotification("Export completed", `${format.toUpperCase()} export for ${doc?.title || "document"} is ready`, "success");

    // If PDF export requested, trigger backend PDF generation + download
    if (format === "pdf" && doc) {
      fireApi(
        exportApi.downloadPdf(doc.docId).then((blob) => {
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `${doc.title}.pdf`;
          a.click();
          URL.revokeObjectURL(url);
        }),
        "exportPdf"
      );
    }
  }, [documents, addNotification, fireApi]);

  const createDocumentFromTemplate = useCallback((templateId: string, title: string): string => {
    const newId = `new-${Date.now()}`;
    const isBlank = templateId === "blank";
    const tpl = isBlank ? null : templates.find((t) => t.id === templateId);
    const newDoc: Document = {
      id: newId,
      docId: `DOC-2026-${String(documents.length + 1).padStart(3, "0")}`,
      title,
      category: "Finance",
      status: "draft",
      version: 1,
      updatedAt: new Date().toISOString().split("T")[0],
      owner: "Priya Sharma",
      ownerAvatar: "PS",
      templateName: isBlank ? undefined : tpl?.name,
      versionHistory: [makeVersionEntry(1, "draft", "Priya Sharma", isBlank ? "Created as blank Doclate" : `Created from ${tpl?.name || "template"}`)],
    };
    setDocuments((prev) => [...prev, newDoc]);
    toast.success("Doclate created", { description: title });
    addNotification("Doclate created", isBlank ? `${title} created` : `${title} created from template`, "success");
    // Create on backend — replace optimistic entry with server response
    fireApi(
      documentsApi.create(templateId, title).then((serverDoc) => {
        setDocuments((curr) => curr.map((d) => (d.id === newId ? serverDoc : d)));
      }),
      "createDocument"
    );
    return newId;
  }, [documents.length, addNotification, fireApi]);

  const updateDocumentTitle = useCallback((id: string, title: string) => {
    setDocuments((prev) => prev.map((d) => (d.id === id ? { ...d, title } : d)));
    fireApi(documentsApi.update(id, { title } as Partial<Document>), "updateTitle");
    toast.success("Doclate renamed", { description: title });
  }, [fireApi]);

  const updateDocumentEditorMode = useCallback((id: string, mode: "structured" | "canvas") => {
    setDocuments((prev) => prev.map((d) => (d.id === id ? { ...d, editorMode: mode } : d)));
    fireApi(documentsApi.update(id, { editorMode: mode } as Partial<Document>), "updateEditorMode");
  }, [fireApi]);

  const importDocument = useCallback((fileName: string, templateName: string, tags?: string[], folderId?: string | null, sourceFile?: string): string => {
    const newId = `imp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const ext = fileName.split(".")?.pop()?.toLowerCase() || "";
    let docIdx = 0;
    setDocuments((prev) => {
      docIdx = prev.length + 1;
      const newDoc: Document = {
        id: newId,
        docId: `DOC-2026-${String(docIdx).padStart(3, "0")}`,
        title: fileName.replace(/\.(pdf|docx|xlsx|json|xml|csv|txt|png|jpg|jpeg)$/i, ""),
        category: "Finance",
        status: "draft",
        version: 1,
        updatedAt: new Date().toISOString().split("T")[0],
        owner: "Priya Sharma",
        ownerAvatar: "PS",
        templateName,
        tags: tags || [],
        folderId: folderId || undefined,
        sourceFile: sourceFile || fileName,
        importedFrom: ext,
        versionHistory: [makeVersionEntry(1, "draft", "Priya Sharma", `Imported from ${fileName}`)],
      };
      return [...prev, newDoc];
    });
    toast.success("Doclate imported", { description: `${fileName} imported as ${templateName}` });
    addNotification("Doclate imported", `${fileName} imported successfully`, "success");
    return newId;
  }, [addNotification]);

  const bulkDelete = useCallback((ids: string[]) => {
    setDocuments((prev) => prev.filter((d) => !ids.includes(d.id)));
    fireApi(documentsApi.bulkDelete(ids), "bulkDelete");
    toast.success(`${ids.length} Doclate(s) deleted`);
  }, [fireApi]);

  const bulkArchive = useCallback((ids: string[]) => {
    setDocuments((prev) =>
      prev.map((d) =>
        ids.includes(d.id) ? { ...d, status: "archived" as const, updatedAt: new Date().toISOString().split("T")[0] } : d
      )
    );
    fireApi(documentsApi.bulkArchive(ids), "bulkArchive");
    toast.success(`${ids.length} Doclate(s) archived`);
  }, [fireApi]);

  const bulkExport = useCallback((ids: string[], format: string) => {
    toast.success(`${ids.length} Doclate(s) exported as ${format.toUpperCase()}`);
    addNotification("Bulk export completed", `${ids.length} Doclates exported as ${format.toUpperCase()}`, "success");
  }, [addNotification]);

  const addFolder = useCallback((name: string, parentId?: string | null, color?: string): string => {
    const newId = `folder-${Date.now()}`;
    const now = new Date().toISOString().split("T")[0];
    const colors = ["indigo", "emerald", "amber", "rose", "violet", "cyan"];
    const newFolder: Folder = {
      id: newId,
      name,
      color: color || colors[Math.floor(Math.random() * colors.length)],
      parentId: parentId ?? null,
      createdAt: now,
      updatedAt: now,
    };
    setFolders((prev) => [...prev, newFolder]);
    toast.success("Folder created", { description: name });
    addNotification("Folder created", `${name} folder created`, "info");
    // Sync to backend — replace optimistic entry with server response
    fireApi(
      foldersApi.create(name, parentId, color).then((serverFolder) => {
        setFolders((curr) => curr.map((f) => (f.id === newId ? serverFolder : f)));
      }),
      "addFolder"
    );
    return newId;
  }, [addNotification, fireApi]);

  const deleteFolder = useCallback((id: string) => {
    // Recursively collect all descendant folder ids
    const getDescendantIds = (fid: string, allFolders: Folder[]): string[] => {
      const children = allFolders.filter((f) => f.parentId === fid);
      return [fid, ...children.flatMap((c) => getDescendantIds(c.id, allFolders))];
    };
    setFolders((prev) => {
      const idsToDelete = new Set(getDescendantIds(id, prev));
      const target = prev.find((f) => f.id === id);
      // Move docs from deleted folders to the parent of the deleted folder
      const parentId = target?.parentId || null;
      setDocuments((docs) =>
        docs.map((d) =>
          d.folderId && idsToDelete.has(d.folderId) ? { ...d, folderId: parentId || undefined } : d
        )
      );
      toast.success("Folder deleted", { description: target?.name });
      fireApi(foldersApi.delete(id), "deleteFolder");
      return prev.filter((f) => !idsToDelete.has(f.id));
    });
  }, [fireApi]);

  const renameFolder = useCallback((id: string, name: string) => {
    setFolders((prev) =>
      prev.map((f) => {
        if (f.id !== id) return f;
        toast.success("Folder renamed", { description: name });
        return { ...f, name };
      })
    );
    fireApi(foldersApi.update(id, { name }), "renameFolder");
  }, [fireApi]);

  const moveDocumentToFolder = useCallback((docId: string, folderId: string | null) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id !== docId) return d;
        return { ...d, folderId: folderId || undefined };
      })
    );
    fireApi(documentsApi.moveToFolder(docId, folderId), "moveDocToFolder");
  }, [fireApi]);

  const copyFolder = useCallback((id: string) => {
    setFolders((prev) => {
      const source = prev.find((f) => f.id === id);
      if (!source) return prev;
      const now = new Date().toISOString().split("T")[0];
      const idMap = new Map<string, string>();

      // Recursively collect folders to copy
      const collectChildren = (parentId: string): Folder[] => {
        return prev.filter((f) => f.parentId === parentId);
      };
      const buildCopies = (folderId: string, newParentId: string | null): Folder[] => {
        const original = prev.find((f) => f.id === folderId);
        if (!original) return [];
        const newId = `folder-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        idMap.set(folderId, newId);
        const copy: Folder = {
          ...original,
          id: newId,
          name: folderId === id ? `${original.name} (Copy)` : original.name,
          parentId: newParentId,
          createdAt: now,
          updatedAt: now,
        };
        const children = collectChildren(folderId);
        return [copy, ...children.flatMap((c) => buildCopies(c.id, newId))];
      };

      const copies = buildCopies(id, source.parentId);

      // Copy documents too
      setDocuments((docs) => {
        const newDocs: Document[] = [];
        docs.forEach((d) => {
          if (d.folderId && idMap.has(d.folderId)) {
            newDocs.push({
              ...d,
              id: `dup-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              docId: `DOC-2026-${String(docs.length + newDocs.length + 1).padStart(3, "0")}`,
              title: `${d.title} (Copy)`,
              folderId: idMap.get(d.folderId)!,
              status: "draft",
              locked: false,
              starred: false,
              versionHistory: [{ version: 1, status: "draft", updatedAt: now, actor: "Priya Sharma", note: `Copied from ${d.title}` }],
            });
          }
        });
        return [...docs, ...newDocs];
      });

      toast.success("Folder copied", { description: `${source.name} (Copy) created with ${copies.length - 1} sub-folders` });
      fireApi(foldersApi.copy(id), "copyFolder");
      return [...prev, ...copies];
    });
  }, [fireApi]);

  const moveFolderToFolder = useCallback((folderId: string, targetParentId: string | null) => {
    // Prevent moving a folder into itself or its descendants
    setFolders((prev) => {
      const getDescendantIds = (fid: string): Set<string> => {
        const children = prev.filter((f) => f.parentId === fid);
        const ids = new Set<string>([fid]);
        children.forEach((c) => getDescendantIds(c.id).forEach((id) => ids.add(id)));
        return ids;
      };
      const descendants = getDescendantIds(folderId);
      if (targetParentId && descendants.has(targetParentId)) {
        toast.error("Cannot move folder", { description: "Cannot move a folder into its own subfolder" });
        return prev;
      }
      const folder = prev.find((f) => f.id === folderId);
      const targetName = targetParentId ? prev.find((f) => f.id === targetParentId)?.name || "folder" : "All Files";
      toast.success("Folder moved", { description: `${folder?.name} → ${targetName}` });
      fireApi(foldersApi.move(folderId, targetParentId), "moveFolder");
      return prev.map((f) =>
        f.id === folderId ? { ...f, parentId: targetParentId, updatedAt: new Date().toISOString().split("T")[0] } : f
      );
    });
  }, [fireApi]);

  const updateFolderColor = useCallback((id: string, color: string) => {
    setFolders((prev) =>
      prev.map((f) => (f.id === id ? { ...f, color } : f))
    );
    fireApi(foldersApi.update(id, { color }), "updateFolderColor");
    toast.success("Folder color updated");
  }, [fireApi]);

  const bulkMoveToFolderFn = useCallback((docIds: string[], folderId: string | null) => {
    setDocuments((prev) =>
      prev.map((d) =>
        docIds.includes(d.id) ? { ...d, folderId: folderId || undefined } : d
      )
    );
    const folderName = folderId ? folders.find((f) => f.id === folderId)?.name || "folder" : "All Files";
    fireApi(documentsApi.bulkMoveToFolder(docIds, folderId), "bulkMoveToFolder");
    toast.success(`${docIds.length} Doclate(s) moved`, { description: `Moved to ${folderName}` });
  }, [folders, fireApi]);

  return (
    <AppContext.Provider
      value={{
        documents,
        notifications,
        searchQuery,
        setSearchQuery,
        sidebarCollapsed,
        setSidebarCollapsed,
        editorFullScreen,
        setEditorFullScreen,
        markNotificationRead,
        markAllNotificationsRead,
        duplicateDocument,
        deleteDocument,
        sendToReview,
        approveAndIssue,
        issueDocument,
        sendToSigning,
        archiveDocument,
        createVersion,
        exportDocument,
        createDocumentFromTemplate,
        updateDocumentTitle,
        updateDocumentEditorMode,
        restoreDocument,
        lockDocument,
        unlockDocument,
        starDocument,
        unstarDocument,
        revokeDocument,
        moveToProject,
        addTag,
        removeTag,
        bulkDelete,
        bulkArchive,
        bulkExport,
        importDocument,
        // Folder management
        folders,
        addFolder,
        deleteFolder,
        renameFolder,
        moveDocumentToFolder,
        copyFolder,
        moveFolderToFolder,
        updateFolderColor,
        bulkMoveToFolder: bulkMoveToFolderFn,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppState must be used within AppProvider");
  return ctx;
}