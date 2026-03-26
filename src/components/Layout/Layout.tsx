import { Outlet } from 'react-router-dom';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import GrainOverlay from '@/components/GrainOverlay/GrainOverlay';
import CustomCursor from '@/components/CustomCursor/CustomCursor';
import './Layout.css';

export default function Layout() {
  return (
    <div className="layout">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="layout__main">
        <Outlet />
      </main>
      <Footer />
      <GrainOverlay />
      <CustomCursor />
    </div>
  );
}
