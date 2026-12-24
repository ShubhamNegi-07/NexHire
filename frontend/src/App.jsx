import { lazy, Suspense } from "react";
import { PageSkeleton } from "./components/loading/Skeletons";
import { useUser } from "@clerk/clerk-react";
import { Navigate, Route, Routes, useLocation } from "react-router";
import HomePage from "./pages/HomePage";

import { Toaster } from "react-hot-toast";
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const ProblemPage = lazy(() => import("./pages/ProblemPage"));
const ProblemsPage = lazy(() => import("./pages/ProblemsPage"));
const SessionPage = lazy(() => import("./pages/SessionPage"));

function App() {
  const { isSignedIn, isLoaded } = useUser();

  const { pathname } = useLocation();
  const page = pathname.split("/")[1] || "home";
  const fallback = <PageSkeleton page={page} />;

  if (!isLoaded) return <div data-theme={page === "home" ? undefined : "nexhire"}>{fallback}</div>;

  return (
    <div data-theme={isSignedIn ? "nexhire" : undefined}>
      <Suspense fallback={fallback}>
        <Routes>
          <Route path="/" element={!isSignedIn ? <HomePage /> : <Navigate to={"/dashboard"} />} />
          <Route path="/dashboard" element={isSignedIn ? <DashboardPage /> : <Navigate to={"/"} />} />
          <Route path="/problems" element={isSignedIn ? <ProblemsPage /> : <Navigate to={"/"} />} />
          <Route path="/problem/:id" element={isSignedIn ? <ProblemPage /> : <Navigate to={"/"} />} />
          <Route path="/session/:id" element={isSignedIn ? <SessionPage /> : <Navigate to={"/"} />} />
        </Routes>
      </Suspense>

      <Toaster toastOptions={{ duration: 3000 }} />
    </div>
  );
}

export default App;