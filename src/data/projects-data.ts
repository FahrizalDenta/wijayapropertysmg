// src/data/projects-data.ts
import project1_img1 from '../assets/project1/img1.jpeg';
import project1_img2 from '../assets/project1/img2.jpeg';
import project1_img3 from '../assets/project1/img3.jpeg';
import project1_img4 from '../assets/project1/img4.jpeg';

// Proyek 2, 3, 4
import project2_img1 from '../assets/project2/img1.jpeg';
import project2_img2 from '../assets/project2/img2.jpeg';
import project2_img3 from '../assets/project2/img3.jpeg';
import project2_img4 from '../assets/project2/img4.jpeg';
import project3_img1 from '../assets/project3/img1.jpeg';
import project3_img2 from '../assets/project3/img2.jpeg';
import project3_img3 from '../assets/project3/img3.jpeg';
import project3_img4 from '../assets/project3/img4.jpeg';
import project4_img1 from '../assets/project4/img1.jpeg';
import project4_img2 from '../assets/project4/img2.jpeg';
import project4_img3 from '../assets/project4/img3.jpeg';
import project4_img4 from '../assets/project4/img4.jpeg';

// Proyek 5-17 (1 gambar per proyek)
import project5_img1 from '../assets/project5/img1.jpeg';
import project5_img2 from '../assets/project5/img2.jpeg';
import project5_img3 from '../assets/project5/img3.jpeg';
import project5_img4 from '../assets/project5/img4.jpeg';

import project6_img1 from '../assets/project6/img1.jpeg';
import project7_img1 from '../assets/project7/img1.jpeg';
import project8_img1 from '../assets/project8/img1.jpeg';
import project9_img1 from '../assets/project9/img1.jpeg';
import project10_img1 from '../assets/project10/img1.jpeg';
import project11_img1 from '../assets/project11/img1.jpeg';
import project12_img1 from '../assets/project12/img1.jpeg';
import project13_img1 from '../assets/project13/img1.jpeg';
import project14_img1 from '../assets/project14/img1.jpeg';
import project15_img1 from '../assets/project15/img1.jpeg';
import project16_img1 from '../assets/project16/img1.jpeg';
import project17_img1 from '../assets/project17/img1.jpeg';

export const projectsData = [
  {
    id: 1,
    title: 'Pembangunan Rumah Tipe 30',
    location: 'Pucanggading, Demak',
    year: '2022',
    client: 'Pak Wibawa',
    description: 'Pembangunan rumah baru tipe 30 dengan desain minimalis modern, mengutamakan pencahayaan alami dan sirkulasi udara yang baik.',
    specifications: [
      'Luas Bangunan: 30m²',
      'Luas Lahan: 60m²',
      'Jumlah Kamar: 2 Kamar Tidur',
      'Estimasi Durasi: 2-3 bulan' // Diperbarui (Tipe 30-45)
    ],
    images: [project1_img1, project1_img2, project1_img3, project1_img4]
  },
  {
    id: 2,
    title: 'Pembangunan Rumah Tipe 32',
    location: 'Pucanggading, Demak',
    year: '2023',
    client: 'Keluarga Budi Santoso',
    description: 'Pembangunan rumah baru tipe 32 dengan desain minimalis modern, mengutamakan pencahayaan alami dan sirkulasi udara yang baik.',
    specifications: [
      'Luas Bangunan: 32m²',
      'Tipe: Minimalis 1 Lantai',
      'Jumlah Kamar: 2 Kamar Tidur',
      'Estimasi Durasi: 2-3 bulan' // Diperbarui (Tipe 30-45)
    ],
    images: [project2_img1, project2_img2, project2_img3, project2_img4]
  },
  {
    id: 3,
    title: 'Pembangunan Rumah Tipe 40',
    location: 'Gayamsari, Semarang',
    year: '2024',
    client: 'Keluarga Jaya',
    description: 'Pembangunan atau renovasi total rumah tipe 40 dengan fokus pada efisiensi ruang dan desain modern minimalis. Termasuk perbaikan dapur, kamar mandi, dan penambahan carport.',
    specifications: [
      'Luas Bangunan: 40m²',
      'Jenis Proyek: Pembangunan/Renovasi Total',
      'Desain: Modern Minimalis',
      'Estimasi Durasi: 2-3 bulan' // Diperbarui (Tipe 30-45)
    ],
    images: [project3_img1, project3_img2, project3_img3, project3_img4]
  },
  {
    id: 4,
    title: 'Pembangunan Rumah Tipe 42',
    location: 'Banyumanik, Semarang',
    year: '2023',
    client: 'Keluarga Pratama',
    description: 'Pembangunan rumah baru tipe 42 dengan arsitektur klasik modern, desain elegan.',
    specifications: [
      'Luas Bangunan: 42m²',
      'Jumlah Lantai: 1 Lantai',
      'Desain: Klasik Modern',
      'Estimasi Durasi: 2-3 bulan' // Diperbarui (Tipe 30-45)
    ],
    images: [project4_img1, project4_img2, project4_img3, project4_img4]
  },
  {
    id: 5,
    title: 'Sewa Apartemen Alton',
    location: 'Tembalang',
    year: '2024',
    client: 'Umum',
    description: 'Layanan sewa Apartemen Alton eksklusif dengan fasilitas lengkap. Cocok untuk eksekutif muda maupun keluarga kecil.',
    specifications: [
      'Tipe Unit: Studio/2 Bedroom', 
      'Fasilitas: Smart TV, AC, Kitchen Set', 
      'Targer: Sewa Harian, Bulanan, Tahunan', 
      'Lokasi Strategis'
    ],
    images: [project5_img1, project5_img2, project5_img3, project5_img4]
  },
  {
    id: 6,
    title: 'Kontrakan Rumah Tipe 60',
    location: 'Mranggen, Kangkung',
    year: '2024',
    client: 'Umum',
    description: 'Layanan kontrakan rumah tipe 60 dengan akses mudah ke fasilitas umum. Nyaman untuk keluarga kecil.',
    specifications: [
      'Luas Bangunan: 60m²', 
      'Jumlah Kamar: 2 Kamar Tidur', 
      'Akses: Dekat Jalan Raya dan Fasilitas Umum', 
      'Target: Kontrak Tahunan'
    ],
    images: [project6_img1]
  },
  {
    id: 7,
    title: 'Pembangunan Rumah Tipe 40',
    location: 'Tembalang, Semarang',
    year: '2023',
    client: 'Keluarga Susilo',
    description: 'Pembangunan rumah baru tipe 40. Desain rumah ini menonjolkan ruang terbuka yang terintegrasi dengan alam, ideal untuk keluarga muda.',
    specifications: [
      'Luas Bangunan: 40m²',
      'Jumlah Kamar: 2 Kamar Tidur',
      'Tipe: Modern Tropis', 
      'Estimasi Durasi: 2-3 bulan' // Diperbarui (Tipe 30-45)
    ],
    images: [project7_img1]
  },
  {
    id: 8,
    title: 'Pembangunan Rumah Tipe 35',
    location: 'Ngaliyan, Semarang',
    year: '2022',
    client: 'Keluarga Setiawan',
    description: 'Proyek pembangunan/renovasi ekstensif untuk rumah tipe 35 yang mengubah rumah menjadi hunian modern dan fungsional. Termasuk perbaikan struktur dan peningkatan desain.',
    specifications: [
      'Luas Bangunan: 35m²',
      'Jenis Proyek: Renovasi Ekstensif', 
      'Fokus: Peningkatan Desain dan Fungsionalitas', 
      'Estimasi Durasi: 2-3 bulan' // Diperbarui (Tipe 30-45)
    ],
    images: [project8_img1]
  },
  {
    id: 9,
    title: 'Pembangunan Rumah Tipe 35',
    location: 'Pedurungan, Semarang',
    year: '2023',
    client: 'Keluarga Ahmad',
    description: 'Pembangunan rumah baru tipe 35 dengan konsep ramah lingkungan. Menggunakan material daur ulang dan sistem hemat energi.',
    specifications: [
      'Luas Bangunan: 35m²',
      'Jumlah Kamar: 2 Kamar Tidur',
      'Fokus: Green Building Concept', 
      'Estimasi Durasi: 2-3 bulan' // Diperbarui (Tipe 30-45)
    ],
    images: [project9_img1]
  },
  {
    id: 10,
    title: 'Pembangunan Rumah Tipe 35',
    location: 'Mranggen',
    year: '2022',
    client: 'Ibu Siti',
    description: 'Pembangunan rumah baru tipe 35 dengan konsep ramah lingkungan. Menggunakan material daur ulang dan sistem hemat energi.',
    specifications: [
      'Luas Bangunan: 35m²',
      'Jumlah Kamar: 2 Kamar Tidur',
      'Estimasi Durasi: 2-3 bulan' // Diperbarui (Tipe 30-45)
    ],
    images: [project10_img1]
  },
  {
    id: 11,
    title: 'Pembangunan Rumah Tipe 60',
    location: 'Semarang Kota',
    year: '2024',
    client: 'Keluarga Bima',
    description: 'Pembangunan rumah baru tipe 60 yang menawarkan keseimbangan antara ruang privat dan ruang keluarga. Desain yang efisien dan estetis.',
    specifications: [
      'Luas Bangunan: 60m²',
      'Jumlah Kamar: 3 Kamar Tidur', 
      'Tipe: Desain Efisien', 
      'Estimasi Durasi: 3-4 bulan' // Diperbarui (Tipe 50++)
    ],
    images: [project11_img1]
  },
  {
    id: 12,
    title: 'Renovasi Eksterior Rumah',
    location: 'Tembalang, Semarang',
    year: '2024',
    client: 'Keluarga Pratama',
    description: 'Proyek renovasi eksterior rumah, termasuk pengecatan ulang, perbaikan fasad, dan penataan taman depan. Memberikan tampilan segar dan modern.',
    specifications: [
      'Jenis Proyek: Renovasi Eksterior', 
      'Fokus: Fasad, Pengecatan, dan Taman', 
      'Peningkatan Curb Appeal', 
      'Estimasi Durasi: 1 bulan' // Dipertahankan (Renovasi minor)
    ],
    images: [project12_img1]
  },
  {
    id: 13,
    title: 'Pembangunan Rumah Tipe 35',
    location: 'Mranggen, Demak',
    year: '2024',
    client: 'Bapak Deni',
    description: 'Pembangunan rumah baru tipe 35 dengan desain minimalis. Rumah ini dirancang dengan ruang terbuka yang luas, ideal untuk mengakomodasi kegiatan keluarga.',
    specifications: [
      'Luas Bangunan: 35m²',
      'Jumlah Kamar: 2 Kamar Tidur',
      'Tipe: Minimalis', 
      'Estimasi Durasi: 2-3 bulan' // Diperbarui (Tipe 30-45)
    ],
    images: [project13_img1]
  },
  {
    id: 14,
    title: 'Pembangunan Rumah Tipe 40',
    location: 'Semarang Kota',
    year: '2022',
    client: 'Ibu Maya',
    description: 'Pembangunan rumah tipe 40 dengan desain kompak dan efisien, cocok untuk lahan terbatas. Menawarkan solusi hunian yang praktis dan modern.',
    specifications: [
      'Luas Bangunan: 40m²',
      'Jumlah Kamar: 2 Kamar Tidur',
      'Tipe: Modern House', 
      'Estimasi Durasi: 2-3 bulan' // Diperbarui (Tipe 30-45)
    ],
    images: [project14_img1]
  },
  {
    id: 15,
    title: 'Pembangunan Rumah Tipe 40',
    location: 'Semarang, Jawa Tengah',
    year: '2023',
    client: 'Keluarga Putri',
    description: 'Pembangunan rumah tipe 40 dengan desain kompak dan efisien, cocok untuk lahan terbatas. Menawarkan solusi hunian yang praktis dan modern.',
    specifications: [
      'Luas Bangunan: 40m²',
      'Jumlah Kamar: 2 Kamar Tidur',
      'Tipe: Compact Modern House', 
      'Estimasi Durasi: 2-3 bulan' // Diperbarui (Tipe 30-45)
    ],
    images: [project15_img1]
  },
  {
    id: 16,
    title: 'Pembangunan Rumah Tipe 35',
    location: 'Mranggen, Demak',
    year: '2024',
    client: 'Bapak Rudi',
    description: 'Pembangunan rumah tinggal baru tipe 35. Desain rumah ini mengutamakan kenyamanan dan pencahayaan alami.',
    specifications: [
      'Luas Bangunan: 35m²',
      'Jumlah Kamar: 2 Kamar Tidur',
      'Tipe: Modern 1 Lantai', 
      'Estimasi Durasi: 2-3 bulan' // Diperbarui (Tipe 30-45)
    ],
    images: [project16_img1]
  },
  {
    id: 17,
    title: 'Pembangunan Rumah Tipe 35',
    location: 'Semarang, Jawa Tengah',
    year: '2024',
    client: 'Bapak Tono',
    description: 'Pembangunan rumah tinggal baru tipe 35 untuk memberikan tampilan baru dan lebih modern, termasuk perbaikan atap, jendela, dan pengecatan.',
    specifications: [
      'Luas Bangunan: 35m²',
      'Jumlah Kamar: 2 Kamar Tidur',
      'Tipe: Modern 1 Lantai', 
      'Estimasi Durasi: 2-3 bulan' // Diperbarui (Tipe 30-45)
    ],
    images: [project17_img1]
  }
];