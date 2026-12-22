import { Outlet } from 'react-router-dom';
import Footer from '../Footer/Footer';
import './Layout.css';

/** Shared shell for every page: the page fills the screen and the footer sits at the bottom. */
export default function Layout() {
  return (
    <div className="layout">
      <div className="layout__page">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
