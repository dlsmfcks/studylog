import { Link, NavLink } from 'react-router-dom';

export default function Header({ title }) {
  return (
    <header className="site-header">
      <div className="header-inner">

        <Link to="/" className="brand">
          <span className="brand-icon">S</span>
          <span>{title}</span>
        </Link>

        <nav className="navigation">
          <NavLink to="/" end>
            대시보드
          </NavLink>

          <NavLink to="/studies" end>
            학습 목록
          </NavLink>

          <NavLink
            to="/studies/new"
            className="create-button"
          >
            + 학습 등록
          </NavLink>
        </nav>

      </div>
    </header>
  );
}