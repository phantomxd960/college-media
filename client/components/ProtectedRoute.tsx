import { Navigate } from "react-router-dom";
import { useAuth } from "@/lib/auth";

interface Props {
  children: React.ReactNode;
  role?: "STUDENT" | "ORGANIZER";
}

export default function ProtectedRoute({ children, role }: Props) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/auth/student" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/home" replace />;
  }

  return <>{children}</>;
}
