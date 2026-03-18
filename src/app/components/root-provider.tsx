import { Outlet } from "react-router";
import { AppProvider } from "../data/app-context";
import { Toaster } from "sonner";

export function RootProvider() {
  return (
    <AppProvider>
      <Toaster position="bottom-right" richColors closeButton />
      <Outlet />
    </AppProvider>
  );
}
