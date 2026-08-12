import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { getCategoryColor } from '@/lib/categoryColor';

function CategoryBadge({ category }) {
    if (!category) return null;
    const color = getCategoryColor(category.id);

    return (
        <span className="text-xs font-semibold uppercase tracking-wide" style={{ color }}>
            {category.name}
        </span>
    );
}

function ArticleCard({ article }) {
    const color = getCategoryColor(article.category?.id);

    return (
        <Link href={route('public.article.show', article.slug)} className="group flex gap-4">
            <div
                className="w-24 h-20 sm:w-28 sm:h-24 bg-gray-100 rounded-md overflow-hidden shrink-0 border-b-2"
                style={{ borderColor: article.thumbnail ? 'transparent' : color + '33' }}
            >
                {article.thumbnail ? (
                    <img
                        src={`/storage/${article.thumbnail}`}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300 text-[10px]">No image</div>
                )}
            </div>
            <div className="min-w-0 flex-1">
                <CategoryBadge category={article.category} />
                <h3 className="font-serif text-base font-semibold text-gray-900 leading-snug mt-1 mb-1 group-hover:opacity-80 transition-opacity line-clamp-2">
                    {article.title}
                </h3>
                <p className="text-xs text-gray-400">
                    {new Date(article.published_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
            </div>
        </Link>
    );
}

function Masthead({ categories, filters, search, setSearch, handleSearch, filterCategory }) {
    const today = new Date().toLocaleDateString('id-ID', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
    });

    return (
        <header className="border-b border-gray-200">
            <div className="max-w-6xl mx-auto px-6 pt-8 pb-6">
                <div className="flex items-center justify-between mb-6">
                    <p className="font-mono text-[11px] tracking-widest text-gray-400 uppercase">
                        Edisi · {today}
                    </p>
                    <Link href={route('login')} className="text-xs text-gray-400 hover:text-gray-700">
                        Masuk sebagai Admin
                    </Link>
                </div>
                <Link href={route('home')} className="block">
                    <h1 className="font-serif text-5xl font-semibold text-gray-900 tracking-tight">Blog.</h1>
                </Link>
                <p className="text-gray-500 text-sm mt-2">Cerita dan catatan dari redaksi kami.</p>
            </div>

            <div className="max-w-6xl mx-auto px-6 flex items-center justify-between border-t border-gray-100 pt-3 pb-3 gap-4 flex-wrap">
                <nav className="flex items-center gap-5 text-sm flex-wrap">
                    <button
                        onClick={() => filterCategory(null)}
                        className="font-medium pb-1 border-b-2 transition-colors"
                        style={{
                            color: !filters.category ? '#111827' : '#9CA3AF',
                            borderColor: !filters.category ? '#4338CA' : 'transparent',
                        }}
                    >
                        Beranda
                    </button>
                    {categories.map((cat) => {
                        const color = getCategoryColor(cat.id);
                        const active = filters.category === cat.slug;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => filterCategory(cat.slug)}
                                className="font-medium pb-1 border-b-2 transition-colors"
                                style={{
                                    color: active ? color : '#9CA3AF',
                                    borderColor: active ? color : 'transparent',
                                }}
                            >
                                {cat.name}
                            </button>
                        );
                    })}
                </nav>

                <form onSubmit={handleSearch}>
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari artikel..."
                        className="border border-gray-200 rounded-full px-4 py-1.5 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:w-64 transition-all"
                    />
                </form>
            </div>
        </header>
    );
}

function Footer({ categories }) {
    return (
        <footer className="border-t border-gray-200 mt-16">
            <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row justify-between gap-6">
                <div>
                    <p className="font-serif text-xl font-semibold text-gray-900 mb-1">Blog.</p>
                    <p className="text-sm text-gray-500">Cerita dan catatan dari redaksi kami.</p>
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    {categories.map((cat) => (
                        <Link
                            key={cat.id}
                            href={route('home', { category: cat.slug })}
                            className="text-gray-500 hover:opacity-70 transition-opacity"
                            style={{ '--hover-color': getCategoryColor(cat.id) }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = getCategoryColor(cat.id))}
                            onMouseLeave={(e) => (e.currentTarget.style.color = '')}
                        >
                            {cat.name}
                        </Link>
                    ))}
                </div>
            </div>
            <div className="max-w-6xl mx-auto px-6 pb-8 text-xs text-gray-400">
                © {new Date().getFullYear()} Blog. Seluruh hak cipta dilindungi.
            </div>
        </footer>
    );
}

export default function Index({ mode, categories, filters, articles, headline, secondary, topStories, latestStories, categorySections }) {
    const [search, setSearch] = useState(filters.search || '');

    function handleSearch(e) {
        e.preventDefault();
        router.get(route('home'), { search, category: filters.category }, { preserveState: true });
    }

    function filterCategory(slug) {
        router.get(route('home'), { category: filters.category === slug ? null : slug }, { preserveState: true });
    }

    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Head title="Blog">
                <meta name="description" content="Cerita dan catatan dari redaksi kami." />
                <meta property="og:type" content="website" />
                <meta property="og:title" content="Blog." />
                <meta property="og:description" content="Cerita dan catatan dari redaksi kami." />
            </Head>
            <Masthead
                categories={categories}
                filters={filters}
                search={search}
                setSearch={setSearch}
                handleSearch={handleSearch}
                filterCategory={filterCategory}
            />

            <div className="flex-1">
                {mode === 'search' ? (
                    /* ---------- MODE PENCARIAN / FILTER ---------- */
                    <div className="max-w-6xl mx-auto px-6 py-10">
                        <p
                            className="font-mono text-xs tracking-widest uppercase mb-1"
                            style={{ color: filters.category ? getCategoryColor(categories.find((c) => c.slug === filters.category)?.id) : '#4338CA' }}
                        >
                            {filters.search ? `Hasil pencarian "${filters.search}"` : 'Kategori'}
                        </p>
                        <h2 className="font-serif text-2xl font-semibold text-gray-900 mb-8">
                            {filters.category
                                ? categories.find((c) => c.slug === filters.category)?.name
                                : 'Hasil Pencarian'}
                        </h2>

                        {articles.data.length === 0 ? (
                            <div className="text-center py-20">
                                <p className="font-serif text-xl text-gray-900 mb-1">Tidak ditemukan</p>
                                <p className="text-gray-500 text-sm">Coba kata kunci atau kategori lain.</p>
                            </div>
                        ) : (
                            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
                                {articles.data.map((article) => (
                                    <ArticleCard key={article.id} article={article} />
                                ))}
                            </div>
                        )}

                        {articles.data.length > 0 && (
                            <div className="mt-10 flex justify-center gap-1.5">
                                {articles.links.map((link, i) => (
                                    <button
                                        key={i}
                                        disabled={!link.url}
                                        onClick={() => link.url && router.get(link.url)}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                        className={`px-3 py-1.5 rounded-lg border text-sm transition-colors ${link.active ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                                            } ${!link.url ? 'opacity-40 cursor-not-allowed' : ''}`}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                ) : (
                    /* ---------- MODE BERANDA (PORTAL) ---------- */
                    <>
                        {headline && (
                            <div className="max-w-6xl mx-auto px-6 py-10 grid lg:grid-cols-3 gap-10">
                                <div className="lg:order-1 order-2">
                                    <p className="font-mono text-xs tracking-widest text-gray-400 uppercase mb-4">
                                        Top Stories
                                    </p>
                                    <div className="divide-y divide-gray-100">
                                        {topStories.map((article, i) => (
                                            <Link
                                                key={article.id}
                                                href={route('public.article.show', article.slug)}
                                                className="group flex gap-3 py-3 first:pt-0"
                                            >
                                                <span
                                                    className="font-serif text-lg shrink-0"
                                                    style={{ color: getCategoryColor(article.category?.id) + '55' }}
                                                >
                                                    {String(i + 1).padStart(2, '0')}
                                                </span>
                                                <div>
                                                    <h4 className="text-sm font-medium text-gray-900 leading-snug group-hover:opacity-70 transition-opacity">
                                                        {article.title}
                                                    </h4>
                                                    <p className="text-xs text-gray-400 mt-1">
                                                        {new Date(article.published_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                                                    </p>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>

                                <div className="lg:col-span-2 lg:order-2 order-1">
                                    <p className="font-mono text-xs tracking-widest text-gray-400 uppercase mb-4">
                                        Headline
                                    </p>
                                    <Link href={route('public.article.show', headline.slug)} className="group block mb-8">
                                        <div className="aspect-[16/9] bg-gray-100 rounded-md overflow-hidden mb-4">
                                            {headline.thumbnail ? (
                                                <img
                                                    src={`/storage/${headline.thumbnail}`}
                                                    alt={headline.title}
                                                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-300 text-sm">Tanpa gambar</div>
                                            )}
                                        </div>
                                        <CategoryBadge category={headline.category} />
                                        <h2 className="font-serif text-3xl font-semibold text-gray-900 leading-tight mt-2 mb-2 group-hover:opacity-80 transition-opacity">
                                            {headline.title}
                                        </h2>
                                        <p className="text-gray-600 text-sm leading-relaxed mb-2 line-clamp-2">{headline.excerpt}</p>
                                        <p className="text-xs text-gray-400">
                                            {headline.user?.name} · {new Date(headline.published_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </p>
                                    </Link>

                                    {secondary.length > 0 && (
                                        <div className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-gray-100">
                                            {secondary.map((article) => (
                                                <ArticleCard key={article.id} article={article} />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {latestStories.length > 0 && (
                            <div className="max-w-6xl mx-auto px-6 py-10 border-t border-gray-100">
                                <h2 className="font-serif text-2xl font-semibold text-gray-900 mb-6">Latest Stories</h2>
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                                    {latestStories.map((article) => (
                                        <ArticleCard key={article.id} article={article} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {categorySections.map((section) => {
                            const color = getCategoryColor(section.category.id);
                            return (
                                <div key={section.category.id} className="max-w-6xl mx-auto px-6 py-10 border-t border-gray-100">
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="font-serif text-2xl font-semibold text-gray-900 flex items-center gap-3">
                                            <span className="w-1.5 h-6 rounded-full inline-block" style={{ background: color }} />
                                            {section.category.name}
                                        </h2>
                                        <button
                                            onClick={() => filterCategory(section.category.slug)}
                                            className="text-sm font-medium hover:underline"
                                            style={{ color }}
                                        >
                                            Lihat semua
                                        </button>
                                    </div>
                                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6">
                                        {section.articles.map((article) => (
                                            <ArticleCard key={article.id} article={article} />
                                        ))}
                                    </div>
                                </div>
                            );
                        })}

                        {!headline && (
                            <div className="max-w-6xl mx-auto px-6 py-24 text-center">
                                <p className="font-serif text-xl text-gray-900 mb-1">Belum ada artikel</p>
                                <p className="text-gray-500 text-sm">Artikel akan muncul di sini setelah dipublikasikan.</p>
                            </div>
                        )}
                    </>
                )}
            </div>

            <Footer categories={categories} />
        </div>
    );
}