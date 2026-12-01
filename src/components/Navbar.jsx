import { useState } from "react";
import { Menu, X, Download } from "lucide-react";

const navLinks = [
  { label: "Tentang Saya", href: "#about" },
  { label: "Pengalaman", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Dokumentasi", href: "#documentation" },
  { label: "Kontak", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md border-b border-slate-800/70 text-white z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <a
          href="#hero"
          className="text-lg font-bold tracking-tight text-white hover:text-blue-400 transition-colors"
        >
          Kelvin<span className="text-blue-500">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-300">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-blue-400 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/CV_ATS_Kelvin_Hendrianto_Poha.pdf"
            download="CV_ATS_Kelvin_Hendrianto_Poha.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600/20 border border-blue-500/40 text-blue-300 hover:bg-blue-600 hover:text-white transition-colors"
          >
            <Download size={15} />
            CV
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-slate-800/80 transition"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-black/95 border-b border-slate-800 px-6 pb-5 pt-2 flex flex-col gap-3 text-sm font-medium text-gray-300">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="py-1.5 hover:text-blue-400 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/CV_ATS_Kelvin_Hendrianto_Poha.pdf"
            download="CV_ATS_Kelvin_Hendrianto_Poha.pdf"
            onClick={() => setMenuOpen(false)}
            className="mt-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
          >
            <Download size={16} />
            Download CV (PDF)
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
