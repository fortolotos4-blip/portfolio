import { Briefcase, GraduationCap, ClipboardCheck, FileText, Layers } from "lucide-react";

const internships = [
  {
    company: "PT Chop Indo Sejahtera",
    location: "Surabaya",
    role: "Web Developer Intern (Magang)",
    period: "Jul 2025 – Sep 2025",
    points: [
      "Merancang dan membangun aplikasi web Dashboard Kinerja Sales menggunakan Laravel, PHP, dan Blade untuk mendukung rekapitulasi performa penjualan dan pengambilan keputusan manajer.",
      "Mengembangkan penyimpanan data daring serta fitur ekspor laporan PDF guna meningkatkan kerapian administrasi dan kemudahan pemantauan data sales.",
    ],
  },
  {
    company: "PT Hartini Putra",
    location: "Surabaya",
    role: "Web Developer Intern (Magang)",
    period: "Jul 2024 – Sep 2024",
    points: [
      "Merancang aplikasi web Tracking Seal Container menggunakan PHP Native, CSS, JavaScript, dan MySQL untuk pencatatan nomor seal serta letak logistik kontainer.",
      "Menyusun struktur pengelolaan master data (kontainer, seal, sopir), pencatatan stok seal, hak akses peran (Admin & Penyelia), dan ekspor laporan guna mempermudah monitoring HRD dan distribusi.",
    ],
  },
];

const adminHighlights = [
  {
    icon: ClipboardCheck,
    title: "Pencatatan & Verifikasi Data",
    desc: "Terbiasa menyusun master data, pencatatan stok seal/logistik, dan rekapitulasi penjualan secara teliti serta terstruktur.",
  },
  {
    icon: FileText,
    title: "Laporan & Dokumentasi",
    desc: "Terbiasa menyiapkan laporan operasional (Excel, Word, PDF) serta menyusun dokumen Panduan Penggunaan untuk setiap aplikasi.",
  },
  {
    icon: Layers,
    title: "Administrasi Operasional & Sistem",
    desc: "Memahami alur kerja peran Admin & Penyelia, integrasi data antar bagian, serta pendampingan pengguna dalam memakai sistem.",
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="bg-black text-white py-20 px-6 border-t border-slate-900"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pengalaman &amp; Pendidikan
          </h2>
          <p className="text-gray-400">
            Ringkasan pengalaman magang, kompetensi administrasi operasional, dan latar belakang akademik.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Pengalaman Magang */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-2.5 text-blue-400 font-semibold text-sm uppercase tracking-wider mb-1">
              <Briefcase size={18} />
              <span>Pengalaman Magang</span>
            </div>

            {internships.map((item) => (
              <div
                key={item.company}
                className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-blue-500/50 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <h3 className="text-lg font-bold text-white">
                    {item.company}{" "}
                    <span className="font-normal text-gray-400 text-base">
                      — {item.location}
                    </span>
                  </h3>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20 w-fit">
                    {item.period}
                  </span>
                </div>

                <p className="text-sm text-blue-400 mt-1 font-medium">
                  {item.role}
                </p>

                <ul className="mt-3 space-y-2 text-sm text-gray-300 leading-relaxed list-disc pl-5">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Pendidikan */}
          <div className="space-y-5">
            <div className="flex items-center gap-2.5 text-blue-400 font-semibold text-sm uppercase tracking-wider mb-1">
              <GraduationCap size={18} />
              <span>Pendidikan</span>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 h-fit">
              <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20">
                Agu 2020 – Feb 2026
              </span>
              <h3 className="text-lg font-bold text-white mt-3">
                Universitas Dinamika
              </h3>
              <p className="text-sm text-blue-400 font-medium mt-1">
                S1 Sistem Informasi · IPK 3,50 / 4,00
              </p>
              <p className="text-sm text-gray-400 mt-1">Surabaya, Jawa Timur</p>

              <div className="mt-4 pt-4 border-t border-slate-800">
                <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-1.5">
                  Tugas Akhir / Skripsi
                </p>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Rancang Bangun Aplikasi Visualisasi Informasi Kinerja Sales dengan
                  Metode Statistika Deskriptif pada Perusahaan Chop Indo Sejahtera.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Highlight Kompetensi Administrasi & Operasional */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {adminHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800/90"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3.5">
                  <Icon size={20} />
                </div>
                <h3 className="text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Experience;
