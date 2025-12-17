import React from 'react';
import { 
  Mail, Phone, MapPin, Facebook, Instagram, 
  Home, Wrench, Building, Handshake, Fence, 
  Key, Layers, LandPlot, Ruler, Truck, 
  Paintbrush, PenTool
} from 'lucide-react'; 
import { Link } from 'react-router-dom'; 
import logoImage from '../assets/logo.jpeg';

// === SAMAKAN DENGAN Services.jsx ===
const services = [
  { name: "Membangun Rumah", icon: Home },
  { name: "Renovasi Rumah", icon: Wrench },
  { name: "Kontrakan", icon: Building },
  { name: "Jual Beli Kavling", icon: Handshake },
  { name: "Pasang Pagar & Kanopi", icon: Fence },
  { name: "Sewa Apartemen", icon: Key },
  { name: "Jasa Sewa Scaffolding", icon: Layers },
  { name: "Pemasangan Paving", icon: LandPlot },
  { name: "Konstruksi Konsultan", icon: Ruler },
  { name: "Jasa Angkut", icon: Truck },
  { name: "Home Interior & Eksterior", icon: Paintbrush },
  { name: "Free Request Desain", icon: PenTool },
];

// === Ikon TikTok Custom (SVG) ===
const TikTokIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 256 256"
    className="h-4 w-4 sm:h-5 sm:w-5 fill-current text-white"
  >
    <path d="M223.7 90.6c-27.1 0-49.1-22-49.1-49.1V32h-38.8v139.5c0 17.7-14.3 32-32 32s-32-14.3-32-32 14.3-32 32-32c3.6 0 7 .6 10.2 1.8V95.8c-3.4-.4-6.8-.6-10.2-.6-35.4 0-64.2 28.8-64.2 64.2s28.8 64.2 64.2 64.2 64.2-28.8 64.2-64.2V95.8c13.3 9.9 29.8 15.8 47.6 15.8h8.1V90.6h-8.1z"/>
  </svg>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <Link to="/">
                <img 
                  src={logoImage} 
                  alt="Wijaya Property Logo" 
                  className="h-8 w-24 sm:h-10 sm:w-32"
                />
              </Link>
            </div>
            <p className="text-gray-300 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
              Wijaya Property — Properti terpercaya lebih dari 10 tahun untuk Indonesia.
            </p>
            
            <div className="flex space-x-3 sm:space-x-4">
              {/* Facebook */}
              <a 
                href="https://www.facebook.com/share/166WeBQpSz" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-gray-800 p-2 sm:p-2 rounded-lg hover:bg-blue-600 transition-colors duration-300"
              >
                <Facebook className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>

              {/* Instagram */}
              <a 
                href="https://www.instagram.com/wijayaproperty.smg" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-gray-800 p-2 sm:p-2 rounded-lg hover:bg-pink-600 transition-colors duration-300"
              >
                <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>

              {/* TikTok */}
              <a 
                href="https://www.tiktok.com/@wijaya_property.smg?_r=1&_t=ZS-910AZTbmn5T" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-gray-800 p-2 sm:p-2 rounded-lg hover:bg-gray-700 transition-colors duration-300"
              >
                <TikTokIcon />
              </a>

              {/* Email */}
              <a 
                href="mailto:wijayapropertysmg@gmail.com" 
                className="bg-gray-800 p-2 sm:p-2 rounded-lg hover:bg-green-600 transition-colors duration-300"
              >
                <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            </div>
          </div>
          
          {/* Tautan Cepat */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Tautan Cepat</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base">Beranda</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base">Tentang Kami</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base">Layanan</Link></li>
              <li><Link to="/portfolio" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base">Portofolio</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base">Kontak</Link></li>
            </ul>
          </div>
          
          {/* Layanan Kami */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Layanan Kami</h3>
            <ul className="space-y-2 sm:space-y-3">
              {services.map((service, idx) => (
                <li key={idx} className="flex items-center space-x-2">
                  <service.icon className="h-4 w-4 text-blue-400 flex-shrink-0" />
                  <span className="text-gray-300 text-sm sm:text-base">{service.name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Info Kontak */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Hubungi Kami</h3>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-blue-400 mr-2 sm:mr-3 mt-1 flex-shrink-0" />
                <p className="text-gray-300 text-sm sm:text-base">
                  Jl. Pucang Gading Raya No.192<br />
                  Pucanggading, Batursari, Kec. Mranggen, Kabupaten Demak, Jawa Tengah 59567
                </p>
              </div>
              
              <div className="flex flex-col">
                <div className="flex items-start">
                  <Phone className="h-5 w-5 text-blue-400 mr-2 mt-1" />
                  <p className="text-gray-300 text-sm sm:text-base">
                    +62 895 3756 00138
                  </p>
                </div>

                <p className="text-gray-300 text-sm sm:text-base ml-7">+62 895 3302 03358</p>
                <p className="text-gray-300 text-sm sm:text-base ml-7">+62 838 7994 2492</p>
              </div>
 
              <div className="flex items-center">
                <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-blue-400 mr-2 sm:mr-3" />
                <p className="text-gray-300 text-sm sm:text-base">
                  wijayapropertysmg@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="text-sm text-gray-400">
              © 2025 Wijaya Property Semarang. All rights reserved.
            </div>
            <div className="flex flex-wrap gap-4 sm:gap-6 text-sm text-gray-400">
              <a className="hover:text-white transition-colors duration-200">Privacy Policy</a>
              <a className="hover:text-white transition-colors duration-200">Terms of Service</a>
              <a className="hover:text-white transition-colors duration-200">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
