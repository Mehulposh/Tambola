import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AuthPage from './pages/AuthPage.jsx';
import TicketPreview from './pages/TicketPreview.jsx';
import { useAuth } from './store.js';

function Home() {
  const { token, user, logout, login } = useAuth();
  useEffect(() => {
    if (!token) return;
    fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
      .then(async (res) => {
        if (res.status === 401) logout();
        else if (res.ok) login(await res.json());
      })
      .catch(() => {});
  }, [token]);

  if (!token) return <Navigate to="/login" replace />;
  return (
    <>
      <header className="mx-auto flex max-w-xl justify-between p-4">
        <span>{user.name} · {user.stats.gamesPlayed} games · {user.stats.wins} wins</span>
        <button onClick={logout} className="underline">Log out</button>
      </header>
      <TicketPreview />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<AuthPage key="login" mode="login" />} />
        <Route path="/register" element={<AuthPage key="register" mode="register" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
