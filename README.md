# dompetkeluarga

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/beecoder77/dompetkeluarga/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/beecoder77/dompetkeluarga/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

DompetKeluarga — situs anggaran rumah tangga Indonesia: dasbor pemasukan dan pengeluaran, anggaran bulanan 50/30/20, dan kalkulator target tabungan, dengan angka acuan resmi BPS dan Bank Indonesia di setiap angka.

Situs statis tanpa framework dan tanpa jaringan: semua halaman memakai hash-route (Dasbor, Pemasukan, Pengeluaran, Anggaran, Tabungan, Metodologi), semua kontrol berfungsi — tambah/hapus transaksi, saring kategori, hitung ulang anggaran dari pemasukanmu, dan simulasi menabung dengan bunga yang bisa diubah. Keluarga contoh yang ditampilkan adalah ilustrasi yang bisa diubah; angka acuan nasionalnya nyata (pengeluaran per kapita Susenas Maret 2024, garis kemiskinan September 2024, UMP Jakarta 2025, rata-rata upah buruh Agustus 2024, BI-Rate November 2026), masing-masing dengan sumber dan tahun.

## Screenshots

![Dasbor](ss/01-dashboard.jpg)

![Anggaran 50/30/20](ss/02-anggaran.jpg)

![Kalkulator tabungan](ss/03-tabungan.jpg)

![Tampilan ponsel](ss/04-phone.jpg)
## Run it

```sh
node serve.ts
```

Lalu buka http://localhost:8080 di desktop Chrome atau di ponsel.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=ws337zp2&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
