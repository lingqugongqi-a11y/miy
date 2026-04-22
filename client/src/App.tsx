import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";
import { AuthGuard } from "./components/AuthGuard";

// ページを遅延読み込みに変更（パフォーマンス最適化）
const Home          = lazy(() => import("./pages/Home"));
const Login         = lazy(() => import("./pages/Login"));
const Albums        = lazy(() => import("./pages/Albums"));
const AlbumDetail   = lazy(() => import("./pages/AlbumDetail"));
const CameraCapture = lazy(() => import("./pages/CameraCapture"));
const Timelapse     = lazy(() => import("./pages/Timelapse"));
const Privacy       = lazy(() => import("./pages/Privacy"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Terms         = lazy(() => import("./pages/Terms"));
const About         = lazy(() => import("./pages/About"));
const NotFound      = lazy(() => import("./pages/NotFound"));

function Router() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">読み込み中...</div>}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/login" component={Login} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/privacy-policy" component={PrivacyPolicy} />
        <Route path="/terms" component={Terms} />
        <Route path="/about" component={About} />
        <Route path="/albums">
          <AuthGuard><Albums /></AuthGuard>
        </Route>
        <Route path="/albums/:id">
          <AuthGuard><AlbumDetail /></AuthGuard>
        </Route>
        <Route path="/albums/:id/camera">
          <AuthGuard><CameraCapture /></AuthGuard>
        </Route>
        <Route path="/albums/:id/timelapse">
          <AuthGuard><Timelapse /></AuthGuard>
        </Route>
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light" switchable>
        <AuthProvider>
          <TooltipProvider>
            <Toaster
              richColors
              position="top-center"
              toastOptions={{
                actionButtonStyle: {
                  backgroundColor: "#10b981",
                  color: "white",
                  borderRadius: "0.5rem",
                  fontWeight: 600,
                  padding: "0.375rem 0.75rem",
                },
              }}
            />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
