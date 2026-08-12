// Estimasi waktu baca berdasarkan jumlah kata, asumsi kecepatan baca rata-rata 200 kata/menit.
export function getReadingTime(html) {
    if (!html) return 1;

    const text = html.replace(/<[^>]*>/g, ' '); // strip HTML tags
    const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.ceil(wordCount / 200);

    return Math.max(1, minutes);
}