import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import Header from "./components/Header";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Register from "./pages/Register";
import OTPVerification from "./pages/OTPVerification";
import AssessmentIntro from "./pages/AssessmentIntro";
import Assessment from "./pages/Assessment";
import Profile from "./pages/Profile";
import InviteMembers from "./pages/InviteMembers";
import AssessmentTerminated from "./pages/AssessmentTerminated";
import AssessmentComplete from "./pages/AssessmentComplete";
import { getCurrentUser } from "./services/authService";

function ProtectedRoute({ children }) {
  return getCurrentUser() ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<OTPVerification />} />

        <Route
          path="/assessment-intro"
          element={
            <ProtectedRoute>
              <AssessmentIntro />
            </ProtectedRoute>
          }
        />

        <Route
          path="/assessment"
          element={
            <ProtectedRoute>
              <Assessment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/invite"
          element={
            <ProtectedRoute>
              <InviteMembers />
            </ProtectedRoute>
          }
        />

        <Route path="/assessment-terminated" element={<AssessmentTerminated />} />
        <Route path="/assessment-complete" element={<AssessmentComplete />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
