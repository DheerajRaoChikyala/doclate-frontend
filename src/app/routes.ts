import { createBrowserRouter } from "react-router";
import { RootProvider } from "./components/root-provider";
import { Layout } from "./components/layout";
import { Dashboard } from "./components/dashboard";
import { NotFound } from "./components/not-found";

// Lazy-loaded routes for code splitting — each becomes a separate chunk
const lazyPage = (loader: () => Promise<Record<string, unknown>>, name: string) => ({
  lazy: async () => {
    const mod = await loader();
    return { Component: mod[name] as React.ComponentType };
  },
});

export const router = createBrowserRouter([
  {
    id: "root",
    path: "/",
    Component: RootProvider,
    children: [
      {
        path: "product",
        ...lazyPage(() => import("./components/product-page"), "ProductPage"),
      },
      {
        path: "login",
        ...lazyPage(() => import("./components/login-page"), "LoginPage"),
      },
      {
        path: "sign/:token",
        ...lazyPage(() => import("./components/signer-experience"), "SignerExperience"),
      },
      {
        path: "verify",
        ...lazyPage(() => import("./components/signided-verify"), "SignidedVerify"),
      },
      {
        id: "layout",
        Component: Layout,
        children: [
          { index: true, Component: Dashboard },
          { path: "files", ...lazyPage(() => import("./components/files-page"), "FilesPage") },
          { path: "templates", ...lazyPage(() => import("./components/templates-page"), "TemplatesPage") },
          { path: "documents/:id", ...lazyPage(() => import("./components/document-detail"), "DocumentDetail") },
          { path: "editor/:id", ...lazyPage(() => import("./components/editor-page"), "EditorPage") },
          { path: "form-fill/:templateId", ...lazyPage(() => import("./components/form-fill-page"), "FormFillPage") },
          { path: "settings", ...lazyPage(() => import("./components/settings-page"), "SettingsPage") },
          { path: "exports", ...lazyPage(() => import("./components/exports-page"), "ExportsPage") },
          { path: "profile", ...lazyPage(() => import("./components/profile-page"), "ProfilePage") },
          { path: "signing", ...lazyPage(() => import("./components/signing-page"), "SigningPage") },
          { path: "signing/new", ...lazyPage(() => import("./components/signing-wizard"), "SigningWizard") },
          { path: "signing/:id", ...lazyPage(() => import("./components/signing-request-detail"), "SigningRequestDetail") },
          { path: "*", Component: NotFound },
        ],
      },
    ],
  },
]);
