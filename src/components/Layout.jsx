import { Outlet } from 'react-router-dom';
import Header from './Header';

export default function Layout() {
  return (
    <>
      <Header title="StudyLog" />

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        © 2026 StudyLog
      </footer>
    </>
  );
}