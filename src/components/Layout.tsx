import { NavLink, Outlet } from 'react-router';

function Layout() {
  return (
    <div className="app">
      <header className="app-header">
        <nav aria-label="Main navigation">
          <ul className="nav-list">
            <li>
              <NavLink to="/" end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/classes" end>
                Classes
              </NavLink>
            </li>
            <li>
              <NavLink to="/classes/new">Add Class</NavLink>
            </li>
            <li>
              <NavLink to="/login">Login</NavLink>
            </li>
          </ul>
        </nav>
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <p>© 2027 Fitness Class Booking</p>
      </footer>
    </div>
  );
}

export default Layout;