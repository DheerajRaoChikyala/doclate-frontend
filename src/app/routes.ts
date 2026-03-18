import { createBrowserRouter } from "react-router";
import { RootProvider } from "./components/root-provider";
import { Layout } from "./components/layout";
import { Dashboard } from "./components/dashboard";
import { FilesPage } from "./components/files-page";
import { TemplatesPage } from "./components/templates-page";
import { DocumentDetail } from "./components/document-detail";
import { EditorPage } from "./components/editor-page";
import { FormFillPage } from "./components/form-fill-page";
import { SettingsPage } from "./components/settings-page";
import { ExportsPage } from "./components/exports-page";
import { LoginPage } from "./components/login-page";
import { NotFound } from "./components/not-found";
import { ProfilePage } from "./components/profile-page";
import { SigningPage } from "./components/signing-page";
import { SigningRequestDetail } from "./components/signing-request-detail";
import { SigningWizard } from "./components/signing-wizard";
import { SignerExperience } from "./components/signer-experience";
import { SignidedVerify } from "./components/signided-verify";
import { ProductPage } from "./components/product-page";

export const router = createBrowserRouter([
  {
    id: "root",
    path: "/",
    Component: RootProvider,
    children: [
      {
        path: "product",
        Component: ProductPage,
      },
      {
        path: "login",
        Component: LoginPage,
      },
      {
        path: "sign/:token",
        Component: SignerExperience,
      },
      {
        path: "verify",
        Component: SignidedVerify,
      },
      {
        id: "layout",
        Component: Layout,
        children: [
          { index: true, Component: Dashboard },
          { path: "files", Component: FilesPage },
          { path: "templates", Component: TemplatesPage },
          { path: "documents/:id", Component: DocumentDetail },
          { path: "editor/:id", Component: EditorPage },
          { path: "form-fill/:templateId", Component: FormFillPage },
          { path: "settings", Component: SettingsPage },
          { path: "exports", Component: ExportsPage },
          { path: "profile", Component: ProfilePage },
          { path: "signing", Component: SigningPage },
          { path: "signing/new", Component: SigningWizard },
          { path: "signing/:id", Component: SigningRequestDetail },
          { path: "*", Component: NotFound },
        ],
      },
    ],
  },
]);
