import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from './store/authStore';
import AppLayout from './layouts/AppLayout';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import InboxPage from './pages/InboxPage';
import DecisionsPage from './pages/DecisionsPage';
import ExperimentsPage from './pages/ExperimentsPage';
import LessonsPage from './pages/LessonsPage';
import ReviewsPage from './pages/ReviewsPage';
import GraveyardPage from './pages/GraveyardPage';
import AICoachPage from './pages/AICoachPage';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30000, retry: 1 } },
});

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/"
            element={
              <PrivateRoute>
                <AppLayout />
              </PrivateRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="inbox" element={<InboxPage />} />
            <Route path="decisions" element={<DecisionsPage />} />
            <Route path="experiments" element={<ExperimentsPage />} />
            <Route path="lessons" element={<LessonsPage />} />
            <Route path="reviews" element={<ReviewsPage />} />
            <Route path="graveyard" element={<GraveyardPage />} />
            <Route path="ai-coach" element={<AICoachPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
