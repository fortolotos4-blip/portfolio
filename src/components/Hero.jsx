import { Download, FolderGit2, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen pt-24 pb-16 flex flex-col justify-center items-center bg-linear-to-b from-black via-gray-900 to-black text-white text-center px-4"
    >
      <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-4xl">
        Halo, saya{" "}
        <span className="text-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.7)]">
          Kelvin Hendrianto Poha
        </span>
      </h1>

      <p className="mt-4 text-base sm:text-lg md:text-xl text-gray-300 font-medium">
        Web Developer &nbsp;·&nbsp; IT Support &nbsp;·&nbsp; Administrasi &amp; Pengolahan Data
      </p>

      <p className="mt-5 max-w-2xl text-gray-400 leading-relaxed">
        Lulusan S1 Sistem Informasi Universitas Dinamika yang berfokus pada pengembangan
        aplikasi web, administrasi dan pengolahan data operasional (Microsoft Office,
        pelaporan, dan pencatatan logistik), serta dukungan teknis IT Support.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 transition rounded-lg font-medium text-white shadow-lg shadow-blue-600/20"
        >
          <FolderGit2 size={18} />
          Lihat Project
        </a>

        <a
          href="/CV_ATS_Kelvin_Hendrianto_Poha.pdf"
          download="CV_ATS_Kelvin_Hendrianto_Poha.pdf"
          className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-blue-500/70 transition rounded-lg font-medium text-gray-100"
        >
          <Download size={18} />
          Download CV (PDF)
        </a>
      </div>

      <div className="mt-8 flex items-center gap-5 text-gray-400">
        <a
          href="https://github.com/fortolotos4-blip"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub Kelvin Hendrianto Poha"
          className="p-2.5 rounded-full bg-slate-900/80 border border-slate-800 hover:border-blue-500/70 hover:text-white transition"
        >
          <GitHubIcon size={19} />
        </a>
        <a
          href="https://www.linkedin.com/in/kelvinhendriantopoha"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn Kelvin Hendrianto Poha"
          className="p-2.5 rounded-full bg-slate-900/80 border border-slate-800 hover:border-blue-500/70 hover:text-blue-400 transition"
        >
          <LinkedInIcon size={19} />
        </a>
        <a
          href="mailto:kelvinnn45@gmail.com"
          aria-label="Email Kelvin Hendrianto Poha"
          className="p-2.5 rounded-full bg-slate-900/80 border border-slate-800 hover:border-blue-500/70 hover:text-blue-400 transition"
        >
          <Mail size={19} />
        </a>
      </div>
    </section>
  );
}

export default Hero;
