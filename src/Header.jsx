import React, { useState } from "react";
import { Link } from "react-router-dom";

function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      <header className="navbar">
        <div className="nav-left">
          <button className="menu-btn" onClick={toggleSidebar}>
            <i className="fa-solid fa-bars"></i>
          </button>
          <div className="logo">
            <i className="fa-solid fa-film red-icon"></i> MOVIEEXPLORER
          </div>
        </div>

        <div className="search-box">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input type="text" placeholder="Search movies, TV shows, anime..." />
          <button className="btn-search">Search</button>
        </div>

        <div className="nav-right">
          <Link to="/Watchlist" className="watchlist-link" onClick={() => window.scrollTo(0, 0)}>
            <i className="fa-solid fa-bookmark red-icon"></i> Watchlist
          </Link>
          <button className="btn-outline" onClick={() => setActiveModal('login')}>
            Log In
          </button>
          <button className="btn-primary" onClick={() => setActiveModal('signup')}>
            Sign Up
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? "active" : ""}`} id="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <i className="fa-solid fa-film red-icon"></i> MOVIEEXPLORER
          </div>
          <button className="close-sidebar" onClick={toggleSidebar}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <ul className="sidebar-menu">
          <li onClick={() => (window.location.href = '/')}>
            <i className="fa-solid fa-house"></i> Home
          </li>
          <li onClick={() => (window.location.href = '/Movielist')}>
            <i className="fa-solid fa-film"></i> Movies
          </li>
          <li onClick={() => (window.location.href = '/Tvlist')}>
            <i className="fa-solid fa-tv"></i> TV Shows
          </li>
          <li onClick={() => (window.location.href = '/People')}>
            <i className="fa-regular fa-user"></i> People
          </li>
        </ul>
      </aside>

      <div 
        className={`overlay ${isSidebarOpen ? "active" : ""}`} 
        id="sidebarOverlay" 
        onClick={toggleSidebar}
      ></div>

      {/* Login Modal */}
      <div 
        className="modal-backdrop" 
        id="loginModal" 
        style={{ display: activeModal === 'login' ? 'flex' : 'none' }}
      >
        <div className="modal">
          <div className="modal-header">
            <h3>
              <i className="fa-solid fa-right-to-bracket red-icon"></i> Log In
            </h3>
            <button className="close-modal" onClick={() => setActiveModal(null)}>
              &times;
            </button>
          </div>
          <form className="modal-body" onSubmit={(e) => e.preventDefault()}>
            <label>Email address</label>
            <input type="email" placeholder="name@example.com" required />

            <label>Password</label>
            <input type="password" placeholder="••••••••" required />

            <div className="form-options">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember me</label>
            </div>

            <button type="submit" className="btn-submit">
              Log In
            </button>
            <p className="modal-footer-text">
              Don't have an account?{" "}
              <Link to="#" onClick={(e) => { e.preventDefault(); setActiveModal('signup'); }}>
                Sign up here
              </Link>
            </p>
          </form>
        </div>
      </div>

      {/* Signup Modal */}
      <div 
        className="modal-backdrop" 
        id="signupModal" 
        style={{ display: activeModal === 'signup' ? 'flex' : 'none' }}
      >
        <div className="modal">
          <div className="modal-header">
            <h3>
              <i className="fa-solid fa-user-plus red-icon"></i> Create Account
            </h3>
            <button className="close-modal" onClick={() => setActiveModal(null)}>
              &times;
            </button>
          </div>
          <form className="modal-body" onSubmit={(e) => e.preventDefault()}>
            <label>Full Name</label>
            <input type="text" placeholder="John Doe" required />

            <label>Email address</label>
            <input type="email" placeholder="name@example.com" required />

            <label>Password</label>
            <input type="password" placeholder="••••••••" required />

            <button type="submit" className="btn-submit">
              Sign Up
            </button>
            <p className="modal-footer-text">
              Already have an account?{" "}
              <Link to="#" onClick={(e) => { e.preventDefault(); setActiveModal('login'); }}>
                Log in here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}

export default Header;