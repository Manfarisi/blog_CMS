<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\Category;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

class ArticleSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::first();

        if (!$user) {
            $this->command->error('Belum ada user. Buat user dulu lewat register/tinker sebelum jalanin seeder ini.');
            return;
        }

        $categories = collect([
            'Teknologi', 'Hiburan', 'Gaya Hidup', 'Kesehatan', 'Bisnis', 'Olahraga',
        ])->map(fn ($name) => Category::firstOrCreate(
            ['slug' => Str::slug($name)],
            ['name' => $name]
        ));

        $tags = collect([
            'Tips', 'Tutorial', 'Review', 'Berita', 'Opini', 'Trending',
        ])->map(fn ($name) => Tag::firstOrCreate(
            ['slug' => Str::slug($name)],
            ['name' => $name]
        ));

        $articles = [
            [
                'title' => '5 Framework JavaScript Terpopuler di Tahun Ini',
                'category' => 'Teknologi',
                'tags' => ['Tutorial', 'Trending'],
                'content' => '<p>Dunia pengembangan web terus berkembang pesat, dan framework JavaScript menjadi salah satu fondasi utama dalam membangun aplikasi modern.</p><p>Dari React hingga Vue, setiap framework punya keunggulan dan use case masing-masing. Artikel ini membahas lima framework yang paling banyak digunakan developer saat ini.</p><ul><li>React — didukung Meta, ekosistem paling besar</li><li>Vue — kurva belajar landai, cocok untuk pemula</li><li>Svelte — performa tinggi, bundle size kecil</li></ul><p>Pemilihan framework sebaiknya disesuaikan dengan kebutuhan proyek dan tim.</p>',
            ],
            [
                'title' => 'Cara Optimasi Query Database MySQL biar Gak Lemot',
                'category' => 'Teknologi',
                'tags' => ['Tutorial', 'Tips'],
                'content' => '<p>Query yang lambat sering jadi biang keladi aplikasi terasa berat. Untungnya ada beberapa teknik sederhana yang bisa langsung diterapkan.</p><p>Mulai dari penggunaan index yang tepat, menghindari <code>SELECT *</code>, sampai memahami <em>explain plan</em> query kamu.</p><blockquote>Index yang salah bisa lebih buruk daripada tidak ada index sama sekali.</blockquote><p>Selalu ukur dulu sebelum optimasi, jangan asal tebak.</p>',
            ],
            [
                'title' => 'Review Laptop Gaming Terbaru: Worth It Buat Kerja?',
                'category' => 'Teknologi',
                'tags' => ['Review'],
                'content' => '<p>Laptop gaming sekarang makin sering dilirik buat kerja berat, bukan cuma main game. Performanya mumpuni buat multitasking dan rendering.</p><p>Dari sisi build quality, desainnya solid dengan bahan aluminium. Layarnya juga tajam dengan refresh rate tinggi.</p><p>Kekurangannya ada di baterai yang boros dan bobot yang lumayan berat buat dibawa mobile.</p>',
            ],
            [
                'title' => 'Rekomendasi Film Terbaik yang Wajib Ditonton Bulan Ini',
                'category' => 'Hiburan',
                'tags' => ['Review', 'Trending'],
                'content' => '<p>Bulan ini banyak rilisan film menarik dari berbagai genre, mulai dari drama, thriller, sampai animasi keluarga.</p><p>Berikut beberapa pilihan yang mendapat respons positif dari kritikus maupun penonton.</p><ol><li>Drama keluarga dengan sinematografi memukau</li><li>Thriller psikologis dengan plot twist tak terduga</li><li>Animasi dengan pesan mendalam untuk segala usia</li></ol>',
            ],
            [
                'title' => 'Konser Musik Terbesar Tahun Ini Segera Digelar',
                'category' => 'Hiburan',
                'tags' => ['Berita'],
                'content' => '<p>Antusiasme penggemar musik tanah air kian meningkat menjelang konser akbar yang akan digelar bulan depan.</p><p>Sejumlah musisi ternama dijadwalkan tampil dalam satu panggung, menjadikan acara ini salah satu yang paling dinantikan tahun ini.</p><p>Tiket dijual mulai minggu depan melalui platform resmi.</p>',
            ],
            [
                'title' => 'Tren Drama Series yang Lagi Ramai Dibicarakan',
                'category' => 'Hiburan',
                'tags' => ['Trending', 'Opini'],
                'content' => '<p>Beberapa judul drama series belakangan ini berhasil mencuri perhatian publik lewat cerita yang segar dan akting para pemainnya.</p><p>Fenomena ini juga didorong oleh algoritma platform streaming yang mempermudah penonton menemukan tontonan baru.</p>',
            ],
            [
                'title' => 'Panduan Meal Prep buat Kamu yang Sibuk Kerja',
                'category' => 'Kesehatan',
                'tags' => ['Tips', 'Tutorial'],
                'content' => '<p>Meal prep alias menyiapkan makanan di awal minggu bisa jadi solusi buat kamu yang sibuk tapi tetap mau makan sehat dan hemat waktu.</p><p>Kuncinya ada di perencanaan menu dan pemilihan wadah penyimpanan yang tepat agar makanan tetap segar.</p><p>Mulai dari porsi kecil dulu sebelum scale up ke meal prep mingguan penuh.</p>',
            ],
            [
                'title' => 'Kenapa Tidur Cukup Itu Penting Banget buat Produktivitas',
                'category' => 'Kesehatan',
                'tags' => ['Opini'],
                'content' => '<p>Banyak orang mengorbankan waktu tidur demi mengejar produktivitas, padahal efeknya justru berkebalikan dalam jangka panjang.</p><p>Kurang tidur memengaruhi fokus, mood, hingga sistem imun tubuh secara signifikan.</p><blockquote>Tidur bukan waktu yang terbuang, tapi investasi untuk performa esok hari.</blockquote>',
            ],
            [
                'title' => 'Strategi Bootstrapping buat Startup Tanpa Modal Besar',
                'category' => 'Bisnis',
                'tags' => ['Tips', 'Opini'],
                'content' => '<p>Tidak semua startup harus mengejar pendanaan besar di awal. Banyak bisnis sukses justru dimulai dari cara bootstrapping.</p><p>Fokus pada validasi produk dan pelanggan pertama jauh lebih penting daripada valuasi tinggi di kertas.</p><p>Efisiensi biaya operasional jadi kunci bertahan di fase-fase awal.</p>',
            ],
            [
                'title' => 'Tren Bisnis Digital yang Diprediksi Naik Tahun Depan',
                'category' => 'Bisnis',
                'tags' => ['Berita', 'Trending'],
                'content' => '<p>Perkembangan teknologi terus membuka peluang bisnis baru di ranah digital, dari otomasi hingga personalisasi layanan.</p><p>Pelaku usaha yang adaptif terhadap perubahan ini punya peluang lebih besar untuk bertahan dan berkembang.</p>',
            ],
            [
                'title' => 'Tips Latihan Lari buat Pemula biar Gak Cepat Cedera',
                'category' => 'Olahraga',
                'tags' => ['Tips', 'Tutorial'],
                'content' => '<p>Lari adalah olahraga yang murah dan mudah diakses, tapi tetap butuh persiapan yang benar agar terhindar dari cedera.</p><p>Mulai dari pemanasan yang cukup, pemilihan sepatu yang tepat, hingga mengatur ritme latihan secara bertahap.</p><ul><li>Jangan langsung lari jauh di minggu pertama</li><li>Perhatikan postur tubuh saat berlari</li><li>Istirahat cukup di antara sesi latihan</li></ul>',
            ],
            [
                'title' => 'Sorotan Pertandingan Akhir Pekan yang Bikin Heboh',
                'category' => 'Olahraga',
                'tags' => ['Berita', 'Trending'],
                'content' => '<p>Akhir pekan ini menyajikan sejumlah pertandingan seru yang berhasil menyita perhatian para penggemar olahraga.</p><p>Beberapa momen dramatis di menit-menit akhir membuat hasil pertandingan sulit ditebak hingga peluit panjang dibunyikan.</p>',
            ],
        ];

        foreach ($articles as $index => $data) {
            $category = $categories->firstWhere('name', $data['category']);
            $publishedAt = Carbon::now()->subDays(11 - $index)->setTime(rand(7, 20), rand(0, 59));
            $isDraft = $index === count($articles) - 1; // artikel terakhir dibuat draft, buat variasi

            $article = Article::create([
                'user_id' => $user->id,
                'category_id' => $category->id,
                'title' => $data['title'],
                'slug' => Str::slug($data['title']) . '-' . Str::random(5),
                'content' => $data['content'],
                'status' => $isDraft ? 'draft' : 'published',
                'meta_title' => $data['title'],
                'meta_description' => Str::limit(strip_tags($data['content']), 150),
                'published_at' => $isDraft ? null : $publishedAt,
                'created_at' => $publishedAt,
                'updated_at' => $publishedAt,
            ]);

            $tagIds = $tags->whereIn('name', $data['tags'])->pluck('id');
            $article->tags()->sync($tagIds);
        }

        $this->command->info('12 artikel dummy berhasil dibuat.');
    }
}