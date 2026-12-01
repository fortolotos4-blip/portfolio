import { useState } from "react";
import {
  Package,
  ChartNoAxesColumnIncreasing,
  Gamepad2,
  Sprout,
  Languages,
  ExternalLink,
  BookOpen,
  Code2,
} from "lucide-react";

const projects = [
  {
    title: "Tracking Seal Container",
    categoryLabel: "Logistik & Administrasi Data",
    categories: ["all", "admin", "web"],
    desc: "Sistem pencatatan nomor seal, stok seal, master data (kontainer, seal, sopir), hak akses Admin & Penyelia, serta ekspor laporan distribusi operasional (PT Hartini Putra).",
    stack: ["PHP Native", "CSS", "JavaScript", "MySQL", "Ekspor Laporan"],
    link: "https://tracking-container.infinityfreeapp.com/",
    guide:
      "https://drive.google.com/file/d/1GO8XD26xZMNN-PD0Qg5i-HfuDtAQU2Bm/view?usp=sharing",
    github: "https://github.com/fortolotos4-blip/tracking_seal",
    icon: Package,
  },
  {
    title: "Dashboard Kinerja Sales",
    categoryLabel: "Analisis Data & Pelaporan",
    categories: ["all", "admin", "web"],
    desc: "Dashboard rekapitulasi dan visualisasi kinerja sales berbasis Statistika Deskriptif lengkap dengan ekspor laporan PDF untuk mendukung pengambilan keputusan manajer (PT Chop Indo Sejahtera).",
    stack: ["Laravel", "PHP", "MySQL/PostgreSQL", "Statistika Deskriptif", "DomPDF"],
    link: "https://visualisasi-kinerja-sales.onrender.com",
    guide:
      "https://drive.google.com/file/d/1k-jGDkY9CSl51n3XAjo8MNUwHD1tTFlf/view?usp=sharing",
    github: "https://github.com/fortolotos4-blip/visualisasi-kinerja-sales",
    icon: ChartNoAxesColumnIncreasing,
  },
  {
    title: "Katalog Tanaman Hias Rahayu",
    categoryLabel: "Katalog & Operasional UMKM",
    categories: ["all", "admin", "web"],
    desc: "Website katalog produk Tanaman Hias Rahayu untuk mengelola daftar produk, informasi harga, dan pemasaran penjualan UMKM secara daring.",
    stack: ["Next.js", "React", "JavaScript", "Tailwind CSS"],
    link: "https://toko-tanaman.vercel.app/",
    guide:
      "https://drive.google.com/file/d/1ktrFsQeVLWhkpWtKTdG8nUsEOHPxACIL/view?usp=sharing",
    github: "https://github.com/fortolotos4-blip/toko-tanaman",
    icon: Sprout,
  },
  {
    title: "Game Rohani Remaja Gereja",
    categoryLabel: "Aplikasi Web Interaktif",
    categories: ["all", "web"],
    desc: "Platform permainan multiplayer online berbasis web yang dilengkapi dengan pengelolaan materi Firman Tuhan.",
    stack: ["Laravel", "PHP", "Blade", "MySQL", "Docker"],
    link: "https://youth-games.onrender.com",
    guide:
      "https://drive.google.com/file/d/1prkYUYJxj5h2w5PjmkfEWg3yic1qBSYw/view?usp=drive_link",
    github: "https://github.com/fortolotos4-blip/Youth-Games",
    icon: Gamepad2,
  },
  {
    title: "SpeakJawa - Penerjemah Bahasa dan Aksara",
    categoryLabel: "Aplikasi Web & Bahasa",
    categories: ["all", "web"],
    desc: "Website penerjemah Bahasa Jawa (Indonesia, Inggris, Mandarin) dilengkapi konversi Aksara Jawa secara otomatis.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: "https://speakjawa.vercel.app/",
    guide:
      "https://drive.google.com/file/d/1JGOgCLXLGOXMiXnnRWDh7i6L1mjU0tso/view?usp=sharing",
    github: "https://github.com/fortolotos4-blip/speakjawa",
    icon: Languages,
  },
];

const filterOptions = [
  { id: "all", label: "Semua Project (5)" },
  { id: "admin", label: "Administrasi, Data & Logistik (3)" },
  { id: "web", label: "Pengembangan Web (5)" },
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = projects.filter((project) =>
    project.categories.includes(activeFilter)
  );

  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden text-white py-20 px-6"
      style={{
        background: `
          linear-gradient(
            180deg,
            #000000 0%,
            #020617 75%,
            #020617 100%
          )
        `,
      }}
    >
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Projects</h2>

        <p className="text-gray-400 leading-relaxed max-w-2xl mx-auto">
          Portofolio sistem pencatatan data, pelaporan operasional, dan aplikasi web yang
          dilengkapi demo langsung, dokumen panduan penggunaan, serta kode sumber.
        </p>

        {/* Filter Tabs */}
        <div className="mt-7 flex flex-wrap justify-center gap-2.5">
          {filterOptions.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setActiveFilter(option.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-600/20"
                    : "bg-slate-900/80 border-slate-700 text-gray-300 hover:border-blue-500/60 hover:text-white"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {filteredProjects.map((project, index) => {
          const Icon = project.icon;
          const isLastOdd =
            filteredProjects.length % 2 === 1 &&
            index === filteredProjects.length - 1;

          return (
            <div
              key={project.title}
              className={`
                group flex flex-col sm:flex-row
                items-start
                gap-5 p-7
                rounded-2xl
                bg-slate-900/80
                border border-slate-700/80
                hover:border-blue-500/70
                hover:-translate-y-1
                hover:shadow-lg hover:shadow-blue-500/5
                transition-all duration-300
                ${isLastOdd ? "md:col-span-2 md:max-w-xl md:mx-auto md:w-full" : ""}
              `}
            >
              {/* Icon */}
              <div className="shrink-0">
                <div className="w-[60px] h-[60px] rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                  <Icon size={28} strokeWidth={1.8} className="text-blue-400" />
                </div>
              </div>

              {/* Vertical Divider */}
              <div className="hidden sm:block w-px self-stretch bg-slate-700/80" />

              {/* Project Details */}
              <div className="flex-1 min-w-0 flex flex-col">
                <span className="text-xs font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-md w-fit mb-2">
                  {project.categoryLabel}
                </span>

                <h3 className="text-xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm md:text-base text-gray-300 leading-relaxed">
                  {project.desc}
                </p>

                {/* Tech & Domain Badges */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-slate-800 text-slate-300 border border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5 text-sm font-medium">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-300 hover:bg-blue-500/20 hover:text-blue-200 transition-colors"
                  >
                    <ExternalLink size={15} />
                    Demo
                  </a>

                  {project.guide && (
                    <a
                      href={project.guide}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 hover:text-amber-200 transition-colors"
                    >
                      <BookOpen size={15} />
                      Panduan
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-gray-200 hover:bg-slate-700 hover:text-white transition-colors"
                    >
                      <Code2 size={15} />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;
