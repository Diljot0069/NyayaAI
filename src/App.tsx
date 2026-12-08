import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/lib/auth-context';
import { LandingPage } from '@/pages/LandingPage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { SignupPage } from '@/pages/auth/SignupPage';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '@/pages/auth/ResetPasswordPage';
import { AppLayout } from '@/components/app/AppLayout';
import { DashboardPage } from '@/pages/app/DashboardPage';
import { ChatPage } from '@/pages/app/ChatPage';
import { AnalyzeDocumentPage } from '@/pages/app/AnalyzeDocumentPage';
import { DocumentAnalysisPage } from '@/pages/app/DocumentAnalysisPage';
import { MyDocumentsPage } from '@/pages/app/MyDocumentsPage';
import { SavedInsightsPage } from '@/pages/app/SavedInsightsPage';
import { ChatHistoryPage } from '@/pages/app/ChatHistoryPage';
import { SettingsPage } from '@/pages/app/SettingsPage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-mist">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-indigo-soft/20 border-t-indigo-soft animate-spin" />
          <p className="text-sm text-slate-500">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="chat" element={<ChatPage />} />
        <Route path="chat/:conversationId" element={<ChatPage />} />
        <Route path="analyze" element={<AnalyzeDocumentPage />} />
        <Route path="analysis/:id" element={<DocumentAnalysisPage />} />
        <Route path="documents" element={<MyDocumentsPage />} />
        <Route path="insights" element={<SavedInsightsPage />} />
        <Route path="history" element={<ChatHistoryPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
