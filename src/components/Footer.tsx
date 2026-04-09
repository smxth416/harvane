import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#004AAD] w-full py-20 rounded-t-[32px] mt-20 border-t border-white/10">
      <div className="site-container grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="md:col-span-2">
        <span className="text-3xl font-serif-display text-[#06DB9A] mb-6 block">HOTEL CENTER</span>
        <p className="text-white/80 max-w-sm text-base">
          The world's most trusted source for ultra-premium hospitality textiles. Since 1984, we have defined the luxury guest experience.
        </p>
        <p className="text-[#06DB9A]/80 mt-12 text-xs uppercase tracking-[0.2em]">
          © {new Date().getFullYear()} HOTEL CENTER. hotelcenter.pt
        </p>
      </div>
      <div>
        <h5 className="text-[#06DB9A] font-serif-display text-xl mb-8">Navigation</h5>
        <ul className="space-y-4">
          <li><Link to="/" className="text-white/80 hover:text-[#06DB9A] transition-colors">Hotels &amp; Resorts</Link></li>
          <li><Link to="/collections" className="text-white/80 hover:text-[#06DB9A] transition-colors">Collections</Link></li>
          <li><Link to="/about" className="text-[#06DB9A] font-medium">About Us</Link></li>
          <li><Link to="/contact" className="text-white/80 hover:text-[#06DB9A] transition-colors">Contact</Link></li>
        </ul>
      </div>
      <div>
        <h5 className="text-[#06DB9A] font-serif-display text-xl mb-8">Legal</h5>
        <ul className="space-y-4">
          <li><a href="#" className="text-white/80 hover:text-[#06DB9A] transition-colors">Privacy Policy</a></li>
          <li><a href="#" className="text-white/80 hover:text-[#06DB9A] transition-colors">Terms of Service</a></li>
          <li><a href="#" className="text-white/80 hover:text-[#06DB9A] transition-colors">Wholesale Policy</a></li>
          <li><a href="#" className="text-white/80 hover:text-[#06DB9A] transition-colors">Global Logistics</a></li>
        </ul>
      </div>
      </div>
    </footer>
  );
};

export default Footer;
