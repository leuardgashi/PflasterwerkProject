import { Header } from "./Header/Header.jsx";
import { Footer } from "./Footer/Footer.jsx";
import "./MainLayout.css";

export function MainLayout({ children }) {
  return (
    <div className="site-shell" id="top">
      <Header />
      <main id="main-content" className="site-main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
