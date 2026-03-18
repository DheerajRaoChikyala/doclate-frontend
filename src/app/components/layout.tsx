import { useState, useRef, useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import {
  FileText,
  LayoutTemplate,
  FilePen,
  ClipboardCheck,
  BadgeCheck,
  PenTool,
  Download,
  Settings,
  Search,
  Bell,
  ChevronDown,
  Plus,
  Home,
  Menu,
  X,
  LogOut,
  User,
  Check,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { Button } from "./ui/button";
import { useAppState } from "../data/app-context";
import { isAuthenticated, clearTokens } from "../services/api-client";

const navItems = [
  { label: "Dashboard", icon: Home, path: "/" },
  { label: "Files", icon: FileText, path: "/files" },
  { label: "Templates", icon: LayoutTemplate, path: "/templates" },
  { label: "Signing", icon: PenTool, path: "/signing" },
  { label: "Exports", icon: Download, path: "/exports" },
];

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { notifications, markNotificationRead, markAllNotificationsRead, searchQuery, setSearchQuery, documents, sidebarCollapsed, setSidebarCollapsed, editorFullScreen } = useAppState();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const searchResults = searchQuery.trim()
    ? documents.filter(
        (d) =>
          d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.docId.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.owner.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifications(false);
      if (userRef.current && !userRef.current.contains(e.target as Node)) setShowUserMenu(false);
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setShowSearchResults(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path.split("?")[0]);
  };

  return (
    <div className="flex h-full bg-[#f8f9fb]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      {!editorFullScreen && (
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-50 ${sidebarCollapsed ? "w-[60px]" : "w-[260px]"} bg-white border-r border-gray-200 flex flex-col transition-all duration-200 lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Logo */}
          <div className="h-16 flex items-center px-3 border-b border-gray-100">
            {sidebarCollapsed ? (
              <div className="flex flex-col items-center w-full gap-1">
                <div className="w-8 h-8 bg-[#030213] rounded-lg flex items-center justify-center cursor-pointer" onClick={() => navigate("/")}>
                  <FileText className="w-4 h-4 text-white" />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 cursor-pointer flex-1" onClick={() => navigate("/")}>
                <div className="w-8 h-8 bg-[#030213] rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-white" />
                </div>
                <div>
                  <span className="text-[15px] tracking-tight" style={{ fontWeight: 600 }}>
                    Doclate
                  </span>
                  <span className="text-[10px] text-muted-foreground ml-1.5 bg-muted px-1.5 py-0.5 rounded">
                    by Aiyug
                  </span>
                </div>
              </div>
            )}
            <button
              className="ml-auto lg:hidden p-1"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* New Document Button */}
          <div className={`px-2 pt-4 pb-2 ${sidebarCollapsed ? "px-2" : "px-4"}`}>
            {sidebarCollapsed ? (
              <button
                className="w-full h-9 flex items-center justify-center bg-[#030213] text-white rounded-lg hover:bg-[#1a1a2e] transition-colors"
                onClick={() => navigate("/templates")}
                title="New Doclate"
              >
                <Plus className="w-4 h-4" />
              </button>
            ) : (
              <Button
                className="w-full justify-center gap-2"
                onClick={() => navigate("/templates")}
              >
                <Plus className="w-4 h-4" />
                New Doclate
              </Button>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-2 py-2 overflow-y-auto">
            {!sidebarCollapsed && (
              <div className="mb-1 px-3 py-2">
                <span className="text-[11px] text-muted-foreground uppercase tracking-wider" style={{ fontWeight: 600 }}>
                  Workspace
                </span>
              </div>
            )}
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    navigate(item.path);
                    setSidebarOpen(false);
                  }}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`w-full flex items-center ${sidebarCollapsed ? "justify-center" : ""} gap-3 px-3 py-2 rounded-lg text-[13px] transition-colors mb-0.5 ${
                    active
                      ? "bg-[#f0f0f5] text-[#030213]"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                  style={{ fontWeight: active ? 500 : 400 }}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && item.label}
                </button>
              );
            })}

            {!sidebarCollapsed && (
              <div className="mt-6 mb-1 px-3 py-2">
                <span className="text-[11px] text-muted-foreground uppercase tracking-wider" style={{ fontWeight: 600 }}>
                  Settings
                </span>
              </div>
            )}
            {sidebarCollapsed && <div className="mt-4" />}
            <button
              onClick={() => navigate("/settings")}
              title={sidebarCollapsed ? "Doclate Policies" : undefined}
              className={`w-full flex items-center ${sidebarCollapsed ? "justify-center" : ""} gap-3 px-3 py-2 rounded-lg text-[13px] transition-colors ${
                isActive("/settings")
                  ? "bg-[#f0f0f5] text-[#030213]"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
              style={{ fontWeight: isActive("/settings") ? 500 : 400 }}
            >
              <Settings className="w-4 h-4 shrink-0" />
              {!sidebarCollapsed && "Doclate Policies"}
            </button>
          </nav>

          {/* Collapse toggle (desktop only) */}
          <div className="hidden lg:flex border-t border-gray-100 px-2 py-2">
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className={`w-full flex items-center ${sidebarCollapsed ? "justify-center" : ""} gap-2 px-3 py-2 rounded-lg text-[12px] text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors`}
              title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="w-4 h-4 shrink-0" />
              ) : (
                <>
                  <PanelLeftClose className="w-4 h-4 shrink-0" />
                  <span>Collapse</span>
                </>
              )}
            </button>
          </div>

          {/* User Profile */}
          <div className="border-t border-gray-100 px-2 py-3">
            {sidebarCollapsed ? (
              <div className="flex justify-center">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-[11px] cursor-pointer" style={{ fontWeight: 600 }} title="Priya Sharma">
                  PS
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 px-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-[11px]" style={{ fontWeight: 600 }}>
                  PS
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] truncate" style={{ fontWeight: 500 }}>Priya Sharma</p>
                  <p className="text-[11px] text-muted-foreground truncate">Admin · Aiyug Corp</p>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
              </div>
            )}
          </div>
        </aside>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        {!editorFullScreen && (
          <header className="h-14 lg:h-16 bg-white border-b border-gray-200 flex items-center px-3 lg:px-6 gap-3 lg:gap-4 shrink-0">
            <button
              className="lg:hidden p-1.5 hover:bg-gray-100 rounded-lg"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Search */}
            <div className="flex-1 max-w-xl relative" ref={searchRef}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search Doclates, templates, IDs..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearchResults(true);
                  }}
                  onFocus={() => searchQuery && setShowSearchResults(true)}
                  className="w-full h-9 pl-10 pr-4 bg-[#f5f5f7] rounded-lg text-[13px] border-none outline-none focus:ring-2 focus:ring-[#030213]/10"
                />
              </div>
              {showSearchResults && searchQuery.trim() && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white rounded-xl shadow-xl border border-gray-200 py-1 z-30 max-h-[360px] overflow-y-auto">
                  {searchResults.length === 0 ? (
                    <div className="px-4 py-6 text-center">
                      <p className="text-[12px] text-muted-foreground">No results for "{searchQuery}"</p>
                    </div>
                  ) : (
                    searchResults.map((doc) => (
                      <button
                        key={doc.id}
                        onClick={() => {
                          navigate(`/documents/${doc.id}`);
                          setShowSearchResults(false);
                          setSearchQuery("");
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 text-left"
                      >
                        <FileText className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-[12px] text-gray-900 truncate" style={{ fontWeight: 500 }}>{doc.title}</p>
                          <p className="text-[10px] text-muted-foreground">{doc.docId} · {doc.owner}</p>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Notifications */}
              <div className="relative" ref={notifRef}>
                <button
                  className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  onClick={() => setShowNotifications(!showNotifications)}
                >
                  <Bell className="w-4.5 h-4.5 text-gray-500" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] text-white flex items-center justify-center" style={{ fontWeight: 600 }}>
                      {unreadCount}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-30">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                      <span className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>Notifications</span>
                      {unreadCount > 0 && (
                        <button
                          onClick={() => markAllNotificationsRead()}
                          className="text-[11px] text-indigo-600 hover:underline"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-[360px] overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="px-4 py-8 text-center">
                          <p className="text-[12px] text-muted-foreground">No notifications</p>
                        </div>
                      ) : (
                        notifications.map((n) => (
                          <button
                            key={n.id}
                            onClick={() => markNotificationRead(n.id)}
                            className={`w-full flex items-start gap-3 px-4 py-3 hover:bg-gray-50 text-left border-b border-gray-50 ${
                              !n.read ? "bg-blue-50/30" : ""
                            }`}
                          >
                            <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                              !n.read ? "bg-blue-500" : "bg-transparent"
                            }`} />
                            <div className="flex-1 min-w-0">
                              <p className="text-[12px] text-gray-900" style={{ fontWeight: n.read ? 400 : 500 }}>{n.title}</p>
                              <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">{n.description}</p>
                              <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
                            </div>
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* User Menu */}
              <div className="relative" ref={userRef}>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-[10px]" style={{ fontWeight: 600 }}>
                    PS
                  </div>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-200 py-1 z-30">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-[13px] text-gray-900" style={{ fontWeight: 500 }}>Priya Sharma</p>
                      <p className="text-[11px] text-muted-foreground">priya@aiyug.com · Admin</p>
                    </div>
                    <button
                      onClick={() => { navigate("/profile"); setShowUserMenu(false); }}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[12px] text-gray-700 hover:bg-gray-50"
                    >
                      <User className="w-3.5 h-3.5" /> Profile & Identity
                    </button>
                    <div className="border-t border-gray-100 mt-1 pt-1">
                      <button
                        onClick={() => { clearTokens(); navigate("/login"); setShowUserMenu(false); }}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[12px] text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="w-3.5 h-3.5" /> Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>
        )}

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto min-h-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}