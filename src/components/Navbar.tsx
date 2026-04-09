import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const linkClass = (path: string) =>
    isActive(path)
      ? "text-primary font-bold border-b border-primary pb-1 uppercase tracking-widest text-xs transition-all"
      : "text-primary/60 hover:text-primary transition-colors duration-300 uppercase tracking-widest text-xs";

  return (
    <nav className="fixed top-0 w-full flex justify-between items-center px-6 md:px-12 py-6 max-w-none bg-surface/80 backdrop-blur-xl z-50 shadow-sm">
      <Link to="/" className="text-2xl font-serif-display italic text-primary">
        HOTEL CENTER
      </Link>
      <div className="hidden md:flex items-center space-x-10">
        <Link to="/" className={linkClass("/")}>Hotels</Link>
        <Link to="/collections" className={linkClass("/collections")}>Collections</Link>
        <Link to="/about" className={linkClass("/about")}>About</Link>
        <Link to="/contact" className={linkClass("/contact")}>Contact</Link>
      </div>
      <Link
        to="/quote"
        className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold uppercase tracking-wider text-xs hover:opacity-80 transition-all active:scale-95"
      >
        Request Quote
      </Link>
    </nav>
  );
};

export default Navbar;
