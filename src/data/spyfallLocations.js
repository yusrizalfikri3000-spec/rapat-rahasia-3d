window.RapatRahasia = window.RapatRahasia || {};
window.RapatRahasia.Data = window.RapatRahasia.Data || {};

// Lokasi & daftar peran untuk mode Spyfall (minimal 8 peran per lokasi agar muat untuk 16+ pemain)
window.RapatRahasia.Data.spyfallLocations = [
  // TEMA: KANTOR & BISNIS
  {
    name: "Ruang Rapat Lantai 5",
    theme: "office",
    roles: ["Bos Besar", "Notulis", "Presentator", "Anak Magang", "Tim IT Support", "HRD", "Klien Penting", "Tukang Bikin Kopi", "Manajer Keuangan"]
  },
  {
    name: "Pantry & Dapur Kantor",
    theme: "office",
    roles: ["Pemburu Kopi Gratis", "Office Boy", "Karyawan Makan Siang", "Tukang Gosip", "Penjaga Kulkas", "HRD", "Anak Baru", "Teknisi Dispenser"]
  },
  {
    name: "Acara Outing Kantor di Villa",
    theme: "office",
    roles: ["Panitia Acara", "MC Games", "Tukang Bakar Sate", "Bos Ikut Karaoke", "Karyawan Mager", "Fotografer Dadakan", "Bendahara", "Pemain Uno"]
  },
  {
    name: "Lift Gedung Perkantoran Jam 9 Pagi",
    theme: "office",
    roles: ["Karyawan Telat", "Kurir Paket", "Direktur", "Satpam Lobby", "Pembawa Kopi", "Tamu Perusahaan", "Teknisi Lift", "Anak Magang"]
  },
  {
    name: "Ruang Server & IT Support",
    theme: "office",
    roles: ["SysAdmin", "Teknisi Jaringan", "Karyawan Lupa Password", "Cyber Security", "Manajer IT", "Vendor Kabel", "Anak Magang IT", "Auditor Sistem"]
  },
  {
    name: "Lobi Kantor Saat Hujan Deras",
    theme: "office",
    roles: ["Resepsionis", "Satpam Payung", "Driver Ojek Online", "Karyawan Nunggu Reda", "Tamu Interview", "Kurir Dokumen", "Office Boy", "Manajer Pulang Cepat"]
  },
  {
    name: "Bazar & Pameran Startup",
    theme: "office",
    roles: ["Founder Startup", "Penjaga Booth", "Investor", "Pemburu Merchandise", "MC Panggung", "Media Liputan", "Desainer Produk", "Pengunjung Nyasar"]
  },
  {
    name: "Kantin Gedung Perkantoran Jam 12",
    theme: "office",
    roles: ["Penjual Nasi Padang", "Kasir Kantin", "Karyawan Antre Panjang", "Grup Makan Bareng", "Pembeli Bungkus", "Office Boy", "Penjual Jus", "Bos Traktir Tim"]
  },

  // TEMA: TEMPAT UMUM & WISATA
  {
    name: "Kafe WiFi Kencang",
    theme: "public",
    roles: ["Barista", "Remote Worker", "Kasir", "Mahasiswa Nugas", "Vlogger Kuliner", "Pelanggan Pesan Lama", "Manajer Kafe", "Teknisi WiFi"]
  },
  {
    name: "Bandara Internasional",
    theme: "public",
    roles: ["Pilot", "Pramugari", "Petugas Imigrasi", "Turis Koper Berat", "Penumpang Kejar Pesawat", "Petugas Bagasi", "Barista Lounge", "Penjaga Toko Duty Free"]
  },
  {
    name: "Stasiun Kereta Komuter",
    theme: "public",
    roles: ["Masinis", "Petugas Peron", "Penumpang Jam Pulang", "Penjual Tiket", "Satpam Stasiun", "Penumpang Salah Arah", "Penjual Roti", "Penumpang Ketiduran"]
  },
  {
    name: "Rumah Sakit",
    theme: "public",
    roles: ["Dokter Jaga", "Perawat", "Pasien Medical Check-Up", "Apoteker", "Keluarga Pasien", "Resepsionis", "Petugas Lab", "Sopir Ambulans"]
  },
  {
    name: "Bioskop Premiere",
    theme: "public",
    roles: ["Penjaga Tiket", "Penjual Popcorn", "Penonton Telat", "Operator Proyektor", "Reviewer Film", "Petugas Kebersihan", "Penonton Bawa Jaket Tebal", "Manajer Bioskop"]
  },
  {
    name: "Pusat Kebugaran (Gym)",
    theme: "public",
    roles: ["Personal Trainer", "Member Baru", "Atlet Angkat Beban", "Resepsionis Gym", "Penjual Minuman Protein", "Peserta Zumba", "Petugas Loker", "Pelari Treadmill"]
  },
  {
    name: "Pantai Wisata",
    theme: "public",
    roles: ["Penjaga Pantai", "Penjual Kelapa Muda", "Peselancar", "Fotografer Wisata", "Turis Berjemur", "Pemain Voli Pantai", "Penyewa Ban Renang", "Pembuat Istana Pasir"]
  },
  {
    name: "Supermarket Akhir Bulan",
    theme: "public",
    roles: ["Kasir", "Penjaga Rak", "Pemburu Diskon", "Pembeli Bulanan", "SPG Produk Baru", "Satpam Pintu", "Petugas Troli", "Tukang Timbang Buah"]
  },
  {
    name: "Salon & Barbershop",
    theme: "public",
    roles: ["Kapster Senior", "Tukang Keramas", "Pelanggan Minta Model Korea", "Kasir", "Pelanggan Antre", "Penjual Vitamin Rambut", "Anak Kecil Takut Gunting", "Pemilik Salon"]
  },
  {
    name: "Restoran All You Can Eat",
    theme: "public",
    roles: ["Koki Pemotong Daging", "Pelayan Isi Ulang", "Pelanggan Perut Kosong", "Pengawas Sisa Makanan", "Kasir", "Tukang Bikin Es Krim", "Tim Racik Saus", "Bos Traktir Divisi"]
  },

  // TEMA: SERU & TAK TERDUGA
  {
    name: "Studio Karaoke Malam Jumat",
    theme: "fun",
    roles: ["Penyanyi Utama", "Operator Lagu", "Pelayan Snack", "Penonton Tepuk Tangan", "Pengatur Mic", "Bos Traktir", "Pencari Lagu Galau", "Penari Latar"]
  },
  {
    name: "Resepsi Pernikahan Rekan Kantor",
    theme: "fun",
    roles: ["Pengantin", "MC Pernikahan", "Penjaga Buku Tamu", "Tim Foto Booth", "Pemburu Rendang", "Rekan Sekantor", "Pemain Band Akustik", "Penerima Lempar Bunga"]
  },
  {
    name: "Kapal Pesiar Mewah",
    theme: "fun",
    roles: ["Kapten Kapal", "Bartender Dek", "Turis Mabuk Laut", "Penghibur Sulap", "Petugas Sekoci", "Koki Restoran Kapal", "Fotografer Dek", "Pemain Casino"]
  },
  {
    name: "Pasar Malam & Wahana Komidi Putar",
    theme: "fun",
    roles: ["Operator Bianglala", "Penjual Gulali", "Penjaga Lempar Gelang", "Pengunjung Rumah Hantu", "Penjual Kerak Telor", "Tukang Parkir", "Pemain Tembak Balon", "Orang Tua Cari Anak"]
  },
  {
    name: "Studio Podcast & Konten Kreator",
    theme: "fun",
    roles: ["Host Podcast", "Bintang Tamu", "Operator Kamera", "Sound Engineer", "Penulis Naskah", "Editor Video", "Manajer Talent", "Tim Sponsor"]
  },
  {
    name: "Escape Room Misteri",
    theme: "fun",
    roles: ["Game Master", "Pemecah Teka-teki", "Tukang Panik", "Pembawa Senter", "Pencari Kunci", "Penjaga Pintu", "Desainer Ruangan", "Pencatat Kode"]
  },
  {
    name: "Perkemahan di Puncak Gunung",
    theme: "fun",
    roles: ["Ketua Pendakian", "Tukang Masak Mie", "Pendaki Kedinginan", "Penjaga Api Unggun", "Fotografer Sunrise", "Pemasang Tenda", "Pembawa Gitar", "Petugas Pos Pendakian"]
  },
  {
    name: "Lapangan Futsal Jumat Malam",
    theme: "fun",
    roles: ["Kiper Dadakan", "Striker Egois", "Wasit", "Pemain Cadangan", "Penjaga Lapangan", "Fotografer Pinggir", "Pembawa Air Mineral", "Suporter Kantor"]
  },
  {
    name: "Konser Musik Stadion",
    theme: "fun",
    roles: ["Vokalis Band", "Petugas Keamanan", "Penonton Baris Depan", "Penjual Lightstick", "Teknisi Sound", "Kameramen Layar Besar", "Penonton Rekam Story", "Petugas Medis"]
  },
  {
    name: "Bengkel Modifikasi Motor",
    theme: "fun",
    roles: ["Mekanik Kepala", "Pelanggan Tanya Harga", "Kasir Sparepart", "Tukang Tambal Ban", "Pembawa Kopi Bengkel", "Kurir Onderdil", "Kolektor Motor Antik", "Tester Knalpot"]
  }
];
