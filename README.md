# Kuesioner App

Aplikasi kuesioner dengan dashboard admin yang menggunakan Google OAuth.

## Langkah Instalasi

1. Install dependensi:

```bash
npm install
```

2. Salin file contoh lingkungan:

```bash
cp .env.example .env
```

3. Isi nilai variabel di `.env`:
   - `DATABASE_URL` = URL koneksi PostgreSQL
   - `GOOGLE_CLIENT_ID` = Client ID Google OAuth
   - `GOOGLE_CLIENT_SECRET` = Client secret Google OAuth
   - `AUTH_SECRET` = secret aplikasi untuk NextAuth
   - `AUTH_URL` = URL aplikasi, biasanya `http://localhost:3000`
   - `ADMIN_EMAILS` = daftar email admin dipisahkan koma

4. Jalankan migrasi database:

```bash
npx prisma migrate dev --name init
```

5. Jalankan aplikasi lokal:

```bash
npm run dev
```

## Variabel Lingkungan

Tambahkan variabel berikut di file `.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
GOOGLE_CLIENT_ID="isi_client_id_google"
GOOGLE_CLIENT_SECRET="isi_client_secret_google"
AUTH_SECRET="isi_secret_aplikasi"
AUTH_URL="http://localhost:3000"
ADMIN_EMAILS="admin@gmail.com,dosen@gmail.com"
```

## Fitur Auth dan Admin

- Google OAuth login menggunakan Auth.js (`next-auth` beta)
- Proteksi `/admin` dan `/api/admin/*`
- Hanya email di `ADMIN_EMAILS` yang dapat mengakses dashboard admin dan API admin
- Halaman kuesioner publik tetap dapat diakses tanpa login

## Cara Menguji

- Buka http://localhost:3000 untuk melihat halaman kuesioner publik.
- Buka http://localhost:3000/admin untuk mengakses dashboard admin.
- Jika belum login, pengguna akan diarahkan ke halaman login Google.
- Login dengan akun yang tercantum di `ADMIN_EMAILS` untuk mengakses admin.
- Jika login dengan akun selain admin, pengguna ditolak dengan pesan akses.

## Struktur Auth

- `src/auth.ts` — konfigurasi Auth.js dan helper `requireAdminSession`
- `app/api/auth/[...nextauth]/route.ts` — route Auth.js untuk sign in / sign out
- `src/middleware.ts` — proteksi rute admin
- `app/admin/page.tsx` — dashboard admin menampilkan nama, email, dan logout

## Catatan

- Pastikan `DATABASE_URL` dan kredensial Google sudah terpasang sebelum menjalankan migrasi.
- Halaman publik seperti `/`, `/api/questions`, dan `/api/submit` tidak memerlukan login.

