/* DompetKeluarga — data.
   Angka acuan nasional: semuanya terverifikasi dari publikasi resmi sebelum ditulis.
   Keluarga contoh: ilustrasi yang bisa diubah pengguna, BUKAN data survei. */
window.DK = window.DK || {};

DK.FACTS = [
  { num: "Rp1.500.556", cap: "Rata-rata pengeluaran per kapita per bulan — makanan 50,10% (Rp751.789), bukan makanan 49,90% (Rp748.767).", src: "BPS, Susenas Maret 2024" },
  { num: "Rp595.242", cap: "Garis kemiskinan per kapita per bulan — kota Rp615.763, desa Rp566.655, DKI Jakarta Rp846.085.", src: "BPS, Profil Kemiskinan Sep 2024 (BRS 15 Jan 2025)" },
  { num: "8,57%", cap: "Penduduk miskin September 2024 — 24,06 juta jiwa, terendah sejak 1960.", src: "BPS, Profil Kemiskinan Sep 2024" },
  { num: "Rp5.396.761", cap: "UMP DKI Jakarta 2025 — naik 6,5% dari Rp5.067.381 pada 2024.", src: "Kepgub DKI Jakarta 829/2024" },
  { num: "Rp3.267.618", cap: "Rata-rata upah buruh per bulan — tertinggi di Jakarta Rp5.806.940.", src: "BPS, Sakernas Agustus 2024" },
  { num: "6,00%", cap: "BI-Rate — naik 25 bps pada RDG 17–18 November 2026 (dari 5,75%).", src: "Bank Indonesia, Nov 2026" },
  { num: "1,57%", cap: "Inflasi tahun kalender 2024 (year-on-year Desember 2024).", src: "BPS, 2024" },
  { num: "Rp3,35 juta", cap: "Rata-rata pengeluaran kelas menengah per kapita per bulan.", src: "BPS, Susenas Maret 2024" },
  { num: "4,85%", cap: "Tingkat pengangguran terbuka Agustus 2025 — 7,46 juta orang.", src: "BPS, Sakernas Agustus 2025" }
];

DK.POVERTY_LINE = [
  { place: "Nasional", value: 595242 },
  { place: "Perkotaan", value: 615763 },
  { place: "Perdesaan", value: 566655 },
  { place: "DKI Jakarta", value: 846085 }
];

DK.WAGES = [
  { group: "Buruh/karyawan/pegawai", value: 3267618 },
  { group: "Rata-rata semua pekerja", value: 2960000 },
  { group: "Pekerja bebas nonpertanian", value: 1930000 },
  { group: "Pekerja bebas pertanian", value: 1320000 }
];

/* Keluarga contoh: 4 orang di Jakarta, dua pencari nafkah.
   Angka dibulatkan dari acuan di atas dan DIBERI LABEL contoh di semua halaman. */
DK.HOUSEHOLD = {
  name: "Keluarga contoh — 4 orang, Jakarta",
  members: 4,
  income: [
    { id: "g1", label: "Gaji ayah (setara UMP Jakarta 2025)", amount: 5400000, kind: "gaji" },
    { id: "g2", label: "Gaji ibu (setara rata-rata upah buruh)", amount: 3300000, kind: "gaji" },
    { id: "g3", label: "Usaha sampingan (warung kelontong)", amount: 800000, kind: "usaha" }
  ],
  expenses: [
    { id: "e1", label: "Makanan & belanja dapur", amount: 2400000, cat: "Kebutuhan" },
    { id: "e2", label: "Sewa kontrakan", amount: 1500000, cat: "Kebutuhan" },
    { id: "e3", label: "Transportasi (motor + angkot)", amount: 900000, cat: "Kebutuhan" },
    { id: "e4", label: "Pendidikan anak", amount: 800000, cat: "Kebutuhan" },
    { id: "e5", label: "Listrik, air & internet", amount: 650000, cat: "Kebutuhan" },
    { id: "e6", label: "Kesehatan", amount: 300000, cat: "Kebutuhan" },
    { id: "e7", label: "Hiburan & makan di luar", amount: 450000, cat: "Keinginan" },
    { id: "e8", label: "Pakaian", amount: 200000, cat: "Keinginan" }
  ],
  goals: [
    { id: "t1", label: "Dana darurat (6× pengeluaran)", target: 43200000, saved: 12000000 },
    { id: "t2", label: "Liburan keluarga ke Yogyakarta", target: 6000000, saved: 2500000 },
    { id: "t3", label: "DP motor baru", target: 5000000, saved: 1000000 }
  ]
};

/* Kaidah umum perencana keuangan (bukan statistik): pembagian 50/30/20
   dan dana darurat 3–6 bulan pengeluaran. */
DK.RULE_503020 = { needs: 50, wants: 30, saving: 20 };
DK.EMERGENCY_MONTHS = [3, 6];
