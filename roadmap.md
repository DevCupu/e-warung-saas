# 🚀 E-Warung SaaS Roadmap

Dokumen ini berisi peta jalan pengembangan platform E-Warung dari tahap awal hingga siap produksi (Production-Ready) dan monetisasi.

---

## ✅ Fase 1: Pondasi & Modul Inti (Selesai)
Fokus pada fungsionalitas dasar manajemen warung.

- [x] **Arsitektur Modular:** Pemisahan fitur per folder (internal/feature).
- [x] **Manajemen Warung (Tenant):** Registrasi, Login, dan Profil.
- [x] **Manajemen Produk:** CRUD Produk & Kategori dengan Multi-tenancy.
- [x] **Manajemen Stok:** Integrasi stok dengan transaksi.
- [x] **Fitur Gambar:** Upload gambar produk dengan pembersihan otomatis.
- [x] **Sistem Transaksi:** Pencatatan penjualan dengan ACID Transaction (Rollback jika gagal).
- [x] **Keamanan Dasar:** Password hashing (bcrypt) & Rate Limiting pada Auth.
- [x] **Dokumentasi API:** Integrasi Swagger/OpenAPI.

---

## 🛠️ Fase 2: Operasional & Pengalaman Warung (Sedang Berjalan)
Fokus pada kemudahan operasional pemilik warung sehari-hari.

- [x] **Dashboard Analytics:**
    - [x] Ringkasan Omzet harian/mingguan/bulanan.
    - [x] Notifikasi Stok Kritis (Low stock alerts).
    - [x] Produk terlaris (Top selling products).
- [x] **Riwayat & Laporan:**
    - [x] Filter transaksi berdasarkan rentang tanggal/periode.
    - [ ] Export laporan ke Excel/PDF.
- [ ] **Manajemen Pelanggan (CRM):** Mencatat data hutang pelanggan (fitur khas warung).
- [ ] **Cetak Struk:** Integrasi printer thermal bluetooth atau share via WhatsApp.
- [ ] **Optimasi Gambar:** Implementasi Image Compression otomatis agar storage lebih hemat.

---

## 💰 Fase 3: SaaS Management & Monetisasi (Owner Perspective)
Fokus pada pengelolaan bisnis SaaS Anda sebagai penyedia layanan.

- [ ] **Super Admin Dashboard:**
    - Monitor jumlah warung yang aktif.
    - Melihat total volume transaksi global (untuk data insight).
- [ ] **Subscription System (Pricing Plans):**
    - **Free Tier:** Max 50 produk, tanpa laporan PDF.
    - **Pro Tier:** Unlimited produk, Laporan PDF, WhatsApp integration.
    - **Business Tier:** Multi-kasir, Supplier management.
- [ ] **Payment Gateway Integration:** Integrasi Midtrans/Xendit untuk pembayaran otomatis biaya langganan.
- [ ] **Access Control (SaaS Middleware):** Menghalangi akses ke fitur tertentu jika masa langganan habis.
- [ ] **Landing Page:** Halaman depan untuk promosi dan pendaftaran warung baru.

---

## 🌐 Fase 4: Infrastruktur & Produksi (Production Ready)
Fokus pada keamanan, performa, dan skalabilitas.

- [x] **Containerization:** Docker & Docker Compose untuk deploy yang konsisten.
- [ ] **CI/CD Pipeline:** Otomatisasi testing dan deployment menggunakan GitHub Actions.
- [ ] **Resilience & Performance (Audit Update):**
    - [ ] **Redis Integration:** Untuk Shared Rate Limiting dan Caching Laporan (Dashboard).
    - [ ] **Security Hardening:** Implementasi Security Headers Middleware (HSTS, CSP, XSS Protection).
    - [ ] **Database Indexing:** Optimasi index pada kolom `store_id`, `created_at`, dan `stock`.
    - [ ] **Request ID Tracing:** Penelusuran log per request untuk debugging produksi.
- [ ] **Cloud Infrastructure:**
    - VPS (DigitalOcean/Linode/AWS).
    - Managed Database (RDS/Cloud SQL) untuk keamanan data.
    - **Cloud Storage:** Migrasi dari local `/uploads` ke S3/GCS agar aplikasi *stateless*.
- [ ] **Monitoring & Logging:**
    - Sentry untuk pelacakan error secara real-time.
    - Prometheus/Grafana untuk monitor performa server.
- [ ] **Backup Otomatis:** Sistem backup database harian ke cloud storage lain.
- [ ] **HTTPS/SSL:** Konfigurasi Nginx/Certbot untuk koneksi aman.

---

## 📈 Estimasi Status
| Progress | Percentage |
| :--- | :--- |
| **Fase 1** | 100% |
| **Fase 2** | 60% |
| **Fase 3** | 0% |
| **Fase 4** | 15% |

> [!TIP]
> Fokus berikutnya disarankan pada **Manajemen Pelanggan (Hutang)** atau mulai melakukan **Production Hardening (Fase 4)** seperti integrasi Redis dan Security Headers agar sistem lebih stabil.
