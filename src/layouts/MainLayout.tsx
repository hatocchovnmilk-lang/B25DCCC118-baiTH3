import { Outlet } from 'react-router-dom';
import { Header } from '../components/Header';

export function MainLayout() {
  return (
    <div className="app-shell">
      <Header />
      <main className="main-container">
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} ShopMini — React + TypeScript + Redux Toolkit</p>
      </footer>
    </div>
  );
}
