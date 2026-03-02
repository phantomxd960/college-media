import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Header from "./components/Header";
import EventDetail from "./pages/EventDetail";
import CollegePage from "./pages/College";
import AuthLanding from "./pages/Auth";
import StudentAuthPage from "./pages/auth/Student";
import OrganizerAuthPage from "./pages/auth/Organizer";
import OrganizerDashboard from "./pages/organizer/Dashboard";
import AdminPage from "./pages/admin/Index";
import ProfilePage from "./pages/Profile";
import { useAuth } from "@/lib/auth";
import { useLocation } from "react-router-dom";
import ProtectedRoute from "@/components/ProtectedRoute";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen bg-background text-foreground">
          <Header />
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/home" element={<Index />} />
            <Route path="/event/:id" element={<EventDetail />} />
            <Route path="/college/:slug" element={<CollegePage />} />
            <Route path="/auth" element={<AuthLanding />} />
            <Route path="/auth/student" element={<StudentAuthPage />} />
            <Route path="/auth/organizer" element={<OrganizerAuthPage />} />
            <Route path="/organizer" element={<OrganizerDashboard />} />
            <Route
path="/profile"
  element={
    <ProtectedRoute>
      <ProfilePage />
    </ProtectedRoute>
  }
/>

            <Route path="/admin" element={<AdminPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
