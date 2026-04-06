import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import '../styles/Header.css';

const Header = () => {
  const { loggedIn, logout } = useAuth();

  return (
    <header className="christmas-header">
      <div className="header-content">
        <div className="brand-area">
          <Link to="/" className="brand-link">
            Navidad <span className="brand-gold">Mágica</span>
          </Link>
        </div>

        <nav className="nav-links">
          <Link to="/" className="nav-item">Inicio</Link>
          <Link to="/regalos" className="nav-item">Lista de Regalos</Link>
          <Link to="/villancicos" className="nav-item">Villancicos</Link>
          {loggedIn && <button onClick={logout} className="logout-btn">Cerrar Sesión</button>}
        </nav>
      </div>
    </header>
  );
};

export default Header;