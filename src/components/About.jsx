import { Code2, FileSpreadsheet, Database, MonitorCog } from "lucide-react";

const skillGroups = [
  {
    category: "Pengembangan Web",
    icon: Code2,
    items: [
      "PHP",
      "Laravel",
      "JavaScript",
      "HTML & CSS",
      "React",
      "Next.js",
      "Bootstrap",
      "Tailwind CSS",
    ],
  },
  {
    category: "Administrasi & Pengolahan Data",
    icon: FileSpreadsheet,
    items: [
      "Microsoft Excel",
      "Microsoft Word",
      "Input & Verifikasi Data",
      "Statistika Deskriptif",
      "Penyusunan Laporan & Panduan",
      "Pencatatan Logistik & Stok",
    ],
  },
  {
    category: "Database & Sistem Informasi",
    icon: Database,
    items: [
      "MySQL",
      "PostgreSQL",
      "Git & GitHub",
      "Sistem Pelaporan & ERP",
      "Manajemen Master Data",
    ],
  },
  {
    category: "IT Support & Jaringan",
    icon: MonitorCog,
    items: [
      "Instalasi & Pengaturan Windows",
      "Troubleshooting Perangkat IT",
      "Konfigurasi Jaringan",
      "Pendampingan Pengguna (User Support)",
    ],
  },
];

function About() {
  return (
    <section id="about" className="bg-black text-white py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Tentang Saya</h2>

        <p className="text-gray-400 leading-relaxed max-w-3xl mx-auto">
          Saya merupakan lulusan S1 Sistem Informasi Universitas Dinamika tahun 2026
          (IPK 3,50/4,00) yang teliti, terstruktur, dan terbiasa bekerja dengan data
          maupun sistem operasional. Saya menggabungkan kompetensi{" "}
          <span className="text-gray-200">Pengembangan Web</span>,{" "}
          <span className="text-gray-200">Administrasi &amp; Pengolahan Data</span>{" "}
          (Microsoft Excel, Word, pencatatan logistik, dan penyusunan laporan), serta{" "}
          <span className="text-gray-200">IT Support</span> untuk membantu kelancaran
          operasional perusahaan.
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.category}
                className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-blue-500/40 transition-colors"
              >
                <div className="flex items-center gap-2.5 text-blue-400 mb-4">
                  <Icon size={18} />
                  <h3 className="text-sm font-semibold uppercase tracking-wider">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm bg-slate-800/90 text-gray-200 rounded-lg border border-slate-700/70"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
