import { Link } from "react-router-dom";
import './Header.css';

function Header({ user }) {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <a className="navbar-brand" href="/">🎓Confession</a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* ✅ Items center aligned */}
        <div className="collapse navbar-collapse align-items-center" id="navbarSupportedContent">
          <div className="ms-auto d-flex align-items-center gap-3">
            
            {/* 🔥 Search form directly here, not inside li */}
            <form className="d-flex" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button className="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>

            {/* Nav links */}
            <ul className="navbar-nav d-flex align-items-center gap-3 mb-0">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/post">Post</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>

              {/* Conditional Login / Username */}
              {user ? (
                <li className="nav-item">
                  <Link className="nav-link" to="/Profile">
                    <span className="nav-link">{user}</span>
                  </Link>
                </li>
              ) : (
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Header;
