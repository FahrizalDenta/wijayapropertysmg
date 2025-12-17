import React from 'react';
import { 
  Home, 
  Wrench, 
  Building, 
  Handshake, 
  Fence, 
  Car, 
  Key, 
  Layers, 
  Ruler, 
  Truck, 
  Paintbrush, 
  PenTool, 
  LandPlot
} from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Home,
      title: 'Membangun Rumah',
      description: 'Pembangunan rumah baru dari perencanaan, perizinan, hingga serah terima kunci.',
      features: ['Desain Arsitektur', 'Legalitas', 'Pembangunan & Interior']
    },
    {
      icon: Wrench,
      title: 'Renovasi Rumah',
      description: 'Renovasi rumah agar lebih modern, fungsional, dan nyaman.',
      features: ['Perbaikan Struktural', 'Peningkatan Desain', 'Ekspansi Ruangan']
    },
    {
      icon: Building,
      title: 'Kontrakan',
      description: 'Pembangunan kontrakan atau kos dengan desain efisien.',
      features: ['Konstruksi Unit', 'Fasilitas Umum', 'Desain Hemat Ruang']
    },
    {
      icon: Handshake,
      title: 'Jual Beli Kavling',
      description: 'Membantu proses jual beli kavling siap bangun di lokasi strategis.',
      features: ['Pencarian Lokasi', 'Survei Lahan', 'Proses Legalitas']
    },
    {
      icon: Fence,
      title: 'Pasang Pagar / Kanopi',
      description: 'Pemasangan pagar dan kanopi modern untuk melindungi serta mempercantik rumah.',
      features: ['Pagar Minimalis', 'Kanopi Baja Ringan', 'Desain Custom']
    },
    {
      icon: Key,
      title: 'Sewa Apartemen',
      description: 'Layanan sewa apartemen dengan berbagai pilihan unit.',
      features: ['Sewa Harian', 'Sewa Bulanan', 'Fasilitas Lengkap']
    },
    {
      icon: Layers,
      title: 'Jasa Sewa Scaffolding',
      description: 'Sewa perancah (scaffolding) untuk mendukung proyek konstruksi.',
      features: ['Sewa Harian', 'Sewa Bulanan', 'Instalasi & Bongkar']
    },
    {
      icon: LandPlot,
      title: 'Pemasangan Paving',
      description: 'Jasa pemasangan jalan paving untuk rumah atau area komersial.',
      features: ['Paving Blok', 'Batu Alam', 'Pola Custom']
    },
    {
      icon: Ruler,
      title: 'Konstruksi Konsultan',
      description: 'Konsultasi konstruksi dari desain hingga manajemen proyek.',
      features: ['Perencanaan Proyek', 'Estimasi Anggaran', 'Pengawasan Lapangan']
    },
    {
      icon: Truck,
      title: 'Jasa Angkut',
      description: 'Layanan pengangkutan material dan barang konstruksi.',
      features: ['Pengiriman Cepat', 'Aman & Terpercaya', 'Harga Terjangkau']
    },
    {
      icon: Paintbrush,
      title: 'Home Interior & Eksterior',
      description: 'Desain dan pengerjaan interior serta eksterior rumah.',
      features: ['Furniture Custom', 'Dekorasi Modern', 'Finishing Premium']
    },
    {
      icon: PenTool,
      title: 'Free Request Desain',
      description: 'Konsultasi desain gratis sesuai kebutuhan Anda.',
      features: ['Desain Rumah', 'Desain Taman', 'Desain Renovasi']
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Layanan Kami
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Kami menyediakan layanan lengkap untuk pembangunan, renovasi, hingga desain properti impian Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <service.icon className="h-7 w-7 text-blue-600" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-5">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-500">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
