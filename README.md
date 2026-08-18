# Blog CMS

Content Management System untuk blog/portal berita, dibangun dengan Laravel, Inertia.js, dan React. Mendukung manajemen artikel lengkap dengan rich text editor, sistem role admin/editor, moderasi komentar, dan tampilan publik bergaya portal berita.

## ✨ Fitur

**Manajemen Konten**
- CRUD artikel dengan rich text editor (bold, italic, heading, list, quote, link, upload gambar inline)
- Kategori & tags dengan relasi many-to-many
- Upload thumbnail artikel
- SEO meta title & description per artikel
- Status draft/published dengan auto-timestamp saat publish

**Role & Permission**
- Role admin & editor dengan hak akses berbeda
- Editor hanya bisa mengelola artikel miliknya sendiri
- Kategori, tags, dan manajemen user dibatasi khusus admin
- Halaman kelola user (tambah/edit/hapus akun editor)

**Komentar**
- Sistem komentar publik dengan moderasi (approve/reject) sebelum tampil
- Halaman moderasi komentar di admin panel

**Dashboard**
- Ringkasan statistik (total artikel, published, draft, komentar pending)
- Grafik tren artikel & komentar 7 hari terakhir

**Halaman Publik**
- Tampilan portal berita: headline besar, top stories, latest stories, section per kategori
- Warna aksen otomatis per kategori
- Related articles & estimasi waktu baca
- Search & filter kategori
- Sitemap.xml, robots.txt, dan Open Graph meta tags otomatis
- Custom halaman 404 & 403

## 🛠️ Tech Stack

| Layer | Teknologi |
|---|---|
| Backend | Laravel 12 |
| Frontend | React + Inertia.js |
| Styling | Tailwind CSS |
| Database | MySQL |
| Rich Text Editor | TipTap |
| Chart | Recharts |
| Auth | Laravel Breeze |

## 📦 Instalasi

### Prasyarat
- PHP >= 8.2
- Composer
- Node.js & npm
- MySQL (disarankan lewat XAMPP)

### Langkah-langkah

1. Clone repository
```bash
   git clone <url-repo-kamu>
   cd blog-cms
```

2. Install dependencies
```bash
   composer install
   npm install
```

3. Setup environment
```bash
   cp .env.example .env
   php artisan key:generate
```

4. Konfigurasi database di `.env`
```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=blog_cms
   DB_USERNAME=root
   DB_PASSWORD=
```

5. Jalankan migration
```bash
   php artisan migrate
```

6. (Opsional) Isi data dummy — 12 artikel contoh dengan berbagai kategori
```bash
   php artisan db:seed --class=ArticleSeeder
```

7. Buat storage link (untuk akses gambar upload)
```bash
   php artisan storage:link
```

8. Jalankan aplikasi (butuh 2 terminal)
```bash
   # Terminal 1
   php artisan serve

   # Terminal 2
   npm run dev
```

9. Buka `http://localhost:8000` di browser

### Membuat akun admin pertama

```bash
php artisan tinker
```
```php
App\Models\User::create([
    'name' => 'Admin',
    'email' => 'admin@example.com',
    'password' => bcrypt('password'),
    'role' => 'admin',
]);
```

## 📁 Struktur Proyek
app/
├── Http/Controllers/
│ ├── Admin/ # Controller khusus admin (User, Comment moderation)
│ ├── ArticleController.php
│ ├── CategoryController.php
│ ├── TagController.php
│ ├── CommentController.php # Submit komentar publik
│ ├── PublicArticleController.php
│ └── DashboardController.php
├── Models/ # Article, Category, Tag, Comment, User
└── Policies/
└── ArticlePolicy.php # Aturan siapa boleh edit/hapus artikel

resources/js/
├── Components/ # RichTextEditor, StatusBadge, dll
├── Layouts/
│ └── AuthenticatedLayout.jsx # Sidebar admin panel
├── Pages/
│ ├── Articles/ # Index, Create, Edit
│ ├── Categories/, Tags/, Comments/, Users/
│ ├── Public/ # Index (portal berita), Show (detail artikel)
│ └── Dashboard.jsx
└── lib/
├── categoryColors.js # Palet warna otomatis per kategori
└── readingTime.js


## 👤 Role & Hak Akses

| Aksi | Admin | Editor |
|---|:---:|:---:|
| Buat artikel | ✅ | ✅ |
| Edit/hapus artikel sendiri | ✅ | ✅ |
| Edit/hapus artikel orang lain | ✅ | ❌ |
| Kelola kategori & tags | ✅ | ❌ |
| Kelola user | ✅ | ❌ |
| Moderasi komentar | ✅ | ✅ |


<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/67724b15-f385-4ce2-9e50-d54d8e5a3f4a" />
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/6f2c932f-8599-4ee6-8a03-ce7e88848eb1" />
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/fcd7199b-939d-4477-a262-9281fd4ef353" />

Admin Section
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/7fe9fc38-28a0-4b1b-9888-9c0132e052b5" />
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/2f3d9893-5500-4437-a14d-1a28a8cac9bd" />
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/f853cc11-e252-4648-abde-c55d1604a895" />

