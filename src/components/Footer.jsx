function Footer() {
  return (
    <footer className="bg-black border-t border-slate-900 text-gray-500 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <p>
          &copy; {new Date().getFullYear()} Kelvin Hendrianto Poha · Sidoarjo, Jawa Timur
        </p>
        <div className="flex items-center gap-5">
          <a
            href="https://www.linkedin.com/in/kelvinhendriantopoha"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/fortolotos4-blip"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="/CV_ATS_Kelvin_Hendrianto_Poha.pdf"
            download="CV_ATS_Kelvin_Hendrianto_Poha.pdf"
            className="hover:text-blue-400 transition-colors"
          >
            Download CV
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
