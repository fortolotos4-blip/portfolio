import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const photos = [
  {
    src: "/documentation/instalasi_windows_1.jpg",
    title: "Setup & Konfigurasi Perangkat Laptop",
    caption:
      "Penyiapan sistem operasi Windows serta konfigurasi dasar perangkat laptop agar siap digunakan.",
  },
  {
    src: "/documentation/instalasi_windows_2.jpg",
    title: "Instalasi Ulang Sistem Operasi Windows",
    caption:
      "Proses clean install Windows dan pembaruan komponen sistem untuk pemeliharaan perangkat.",
  },
  {
    src: "/documentation/konfigurasi_jaringan.jpg",
    title: "Diagnosa Driver & Uji Konektivitas Jaringan",
    caption:
      "Pemeriksaan status driver melalui Device Manager serta pengujian kecepatan dan kestabilan koneksi jaringan pada PC pengguna.",
  },
];

function Documentation() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [touchStart, setTouchStart] = useState(null);

  const activePhoto = photos[currentIndex];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStart === null) return;

    const difference = touchStart - e.changedTouches[0].clientX;

    if (difference > 50) {
      nextSlide();
    } else if (difference < -50) {
      prevSlide();
    }

    setTouchStart(null);
  };

  useEffect(() => {
    if (!selectedPhoto) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedPhoto(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto]);

  return (
    <section
      id="documentation"
      className="relative isolate overflow-hidden text-white py-24 px-6"
      style={{
        background: `
          linear-gradient(
            180deg,
            #020617 0%,
            #020617 25%,
            #000000 100%
          )
        `,
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold">Dokumentasi</h2>

          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Aktivitas dan praktik teknis di bidang IT Support, instalasi sistem operasi,
            serta pengecekan perangkat dan jaringan.
          </p>
        </div>

        {/* Stacked Carousel */}
        <div
          className="flex flex-col items-center"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative w-[220px] sm:w-[270px] h-[300px] sm:h-[350px]">
            {photos.map((photo, index) => {
              const offset =
                (index - currentIndex + photos.length) % photos.length;

              if (offset > 2) return null;

              return (
                <div
                  key={photo.src}
                  className="absolute inset-0 rounded-2xl overflow-hidden border border-slate-600 bg-slate-800 shadow-2xl transition-all duration-500 ease-in-out"
                  style={{
                    zIndex: photos.length - offset,
                    transform: `
                      translate(${offset * 9}px, ${offset * -9}px)
                      rotate(${offset * 2}deg)
                      scale(${1 - offset * 0.045})
                    `,
                    opacity: 1 - offset * 0.12,
                  }}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover cursor-pointer"
                    onClick={() => setSelectedPhoto(photo)}
                    onError={(e) => {
                      e.currentTarget.style.opacity = "0";
                    }}
                  />
                </div>
              );
            })}
          </div>

          {/* Caption for active slide */}
          <div className="mt-8 text-center max-w-md px-4 min-h-[68px]">
            <h3 className="text-base sm:text-lg font-semibold text-blue-400">
              {activePhoto.title}
            </h3>
            <p className="mt-1.5 text-sm text-gray-400 leading-relaxed">
              {activePhoto.caption}
            </p>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-8 mt-6">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Foto sebelumnya"
              className="p-3 rounded-full border border-slate-700 hover:bg-blue-600 hover:border-blue-600 transition cursor-pointer"
            >
              <ChevronLeft size={24} />
            </button>

            <span className="text-gray-400 text-sm min-w-[65px] text-center">
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(photos.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Foto berikutnya"
              className="p-3 rounded-full border border-slate-700 hover:bg-blue-600 hover:border-blue-600 transition cursor-pointer"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-4">
            Klik foto untuk memperbesar, atau geser / gunakan tombol navigasi
          </p>
        </div>
      </div>

      {/* Image Preview Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-5"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Tutup foto"
            className="absolute top-6 right-6 text-white hover:text-blue-400 transition cursor-pointer"
          >
            <X size={30} />
          </button>

          <img
            src={selectedPhoto.src}
            alt={selectedPhoto.title}
            className="max-w-full max-h-[78vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <div
            className="mt-4 text-center max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-base font-semibold text-white">
              {selectedPhoto.title}
            </p>
            <p className="text-sm text-gray-400 mt-1">
              {selectedPhoto.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default Documentation;
