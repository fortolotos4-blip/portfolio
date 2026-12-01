import { Mail, MessageCircle, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

const contacts = [
  {
    name: "Email",
    detail: "kelvinnn45@gmail.com",
    href: "mailto:kelvinnn45@gmail.com",
    external: false,
    icon: Mail,
    accent: "text-blue-400",
    borderHover: "hover:border-blue-500",
  },
  {
    name: "WhatsApp",
    detail: "0895-2349-9390",
    href: "https://wa.me/6289523499390",
    external: true,
    icon: MessageCircle,
    accent: "text-green-400",
    borderHover: "hover:border-green-500",
  },
  {
    name: "LinkedIn",
    detail: "kelvinhendriantopoha",
    href: "https://www.linkedin.com/in/kelvinhendriantopoha",
    external: true,
    icon: LinkedInIcon,
    accent: "text-sky-400",
    borderHover: "hover:border-sky-400",
  },
  {
    name: "GitHub",
    detail: "fortolotos4-blip",
    href: "https://github.com/fortolotos4-blip",
    external: true,
    icon: GitHubIcon,
    accent: "text-gray-200",
    borderHover: "hover:border-gray-400",
  },
];

function Contact() {
  return (
    <section id="contact" className="bg-gray-950 text-white py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Kontak</h2>

        <p className="text-gray-400 mb-10 max-w-xl mx-auto">
          Saya terbuka untuk peluang kerja penuh waktu, magang, freelance, maupun
          kolaborasi proyek di bidang Web Development, IT Support, serta Administrasi
          &amp; Pengolahan Data.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {contacts.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className={`bg-gray-900 p-6 rounded-xl hover:bg-gray-800/90 transition border border-gray-800 ${item.borderHover} flex flex-col items-center`}
              >
                <Icon size={24} className={`${item.accent} mb-3`} />
                <h3 className={`text-base font-semibold ${item.accent}`}>
                  {item.name}
                </h3>
                <p className="mt-1.5 text-gray-400 text-sm break-all">
                  {item.detail}
                </p>
              </a>
            );
          })}
        </div>

        <div className="mt-10">
          <a
            href="/CV_ATS_Kelvin_Hendrianto_Poha.pdf"
            download="CV_ATS_Kelvin_Hendrianto_Poha.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition shadow-lg shadow-blue-600/20"
          >
            <Download size={18} />
            Unduh CV Terbaru (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
