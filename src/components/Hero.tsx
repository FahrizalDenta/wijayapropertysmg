import React, { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Award,
  Users,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// Import gambar lokal
import heroImage1 from "../assets/home.jpeg";
import heroImage2 from "../assets/home2.jpeg";
import heroImage3 from "../assets/home4.jpeg";
import heroImage4 from "../assets/serahterima1.jpeg";
import heroImage5 from "../assets/serahterima2.jpeg";
import heroImage6 from "../assets/serahterima4.jpeg";
import heroImage7 from "../assets/serahterima5.jpeg";
import heroImage8 from "../assets/sketsa1.jpeg";
import heroImage9 from "../assets/sketsa2.jpeg";
import heroImage10 from "../assets/sketsa3.jpeg";

// Array berisi gambar + video
const slides = [
  { type: "image", src: heroImage1 },
  { type: "image", src: heroImage2 },
  { type: "image", src: heroImage3 },
  { type: "video", src: "/videos/video1.mp4" }, // video lokal
  { type: "image", src: heroImage4 },
  { type: "image", src: heroImage5 },
  { type: "image", src: heroImage6 },
  { type: "image", src: heroImage7 },
  { type: "image", src: heroImage8 },
  { type: "image", src: heroImage9 },
  { type: "image", src: heroImage10 },
];

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Fungsi untuk next & prev
  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);

  // Auto-slide (pause kalau video sedang diputar)
  useEffect(() => {
    if (isVideoPlaying || slides[currentIndex].type === "video") return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isVideoPlaying, currentIndex]);

  // Event listener video
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handlePlay = () => setIsVideoPlaying(true);
    const handlePause = () => setIsVideoPlaying(false);
    const handleEnded = () => setIsVideoPlaying(false);

    videoElement.addEventListener("play", handlePlay);
    videoElement.addEventListener("pause", handlePause);
    videoElement.addEventListener("ended", handleEnded);

    return () => {
      videoElement.removeEventListener("play", handlePlay);
      videoElement.removeEventListener("pause", handlePause);
      videoElement.removeEventListener("ended", handleEnded);
    };
  }, [currentIndex]);

  return (
    <section className="pt-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text kiri */}
          <div className="space-y-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Wujudkan Properti Impian Anda Bersama{" "}
              <span className="text-blue-600">Wijaya Property</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
              Wijaya Property siap membantu Anda menemukan rumah idaman maupun
              properti investasi yang sesuai kebutuhan. Dengan desain modern dan
              lokasi strategis, kami hadir untuk mewujudkan masa depan yang lebih
              baik bagi keluarga Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href="/portfolio"
                className="bg-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 flex items-center justify-center group text-sm sm:text-base"
              >
                Lihat Portofolio
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a
                href="/contact"
                className="bg-orange-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-orange-700 transition-all duration-300 flex items-center justify-center group text-sm sm:text-base"
              >
                Konsultasi Gratis
              </a>
            </div>
          </div>

          {/* Slider kanan */}
          <div className="relative w-full h-96 sm:h-[480px] lg:h-[600px] rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
                  index === currentIndex
                    ? "opacity-100 z-10"
                    : "opacity-0 hidden"
                }`}
              >
                {slide.type === "video" ? (
                  <video
                    ref={videoRef}
                    src={slide.src}
                    controls
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={slide.src}
                    alt={`Slide ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            ))}

            {/* Tombol navigasi */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition z-20"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition z-20"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Indikator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 w-2 rounded-full bg-white transition ${
                    index === currentIndex
                      ? "bg-opacity-100"
                      : "bg-opacity-50 hover:bg-opacity-75"
                  }`}
                ></button>
              ))}
            </div>
          </div>
        </div>

        {/* Statistik */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">500+</h3>
            <p className="text-base text-gray-600">Proyek Selesai</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">300+</h3>
            <p className="text-base text-gray-600">Klien Puas</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">10+</h3>
            <p className="text-base text-gray-600">Tahun Pengalaman</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
