import { Head, Link, useForm } from '@inertiajs/react';
// import { getCategoryColor } from '@/lib/categoryColors';
import { getReadingTime } from '@/lib/readingTime';
import { getCategoryColor } from '@/lib/categoryColor';

export default function Show({ article, related }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        content: '',
    });

    function submitComment(e) {
        e.preventDefault();
        post(route('comments.store', article.id), {
            onSuccess: () => reset(),
        });
    }

    const categoryColor = getCategoryColor(article.category?.id);
    const readingTime = getReadingTime(article.content);

    return (
        <div className="min-h-screen bg-white">
            <Head title={article.meta_title || article.title}>
                <meta name="description" content={article.meta_description || ''} />

                <meta property="og:type" content="article" />
                <meta property="og:title" content={article.meta_title || article.title} />
                <meta property="og:description" content={article.meta_description || ''} />
                <meta property="og:url" content={window.location.href} />
                {article.thumbnail && (
                    <meta property="og:image" content={`${window.location.origin}/storage/${article.thumbnail}`} />
                )}

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={article.meta_title || article.title} />
                <meta name="twitter:description" content={article.meta_description || ''} />
            </Head>

            <header className="border-b border-gray-100">
                <div className="max-w-3xl mx-auto px-6 py-6">
                    <Link href={route('home')} className="font-serif text-xl font-semibold text-gray-900">
                        Blog<span className="text-indigo-600">.</span>
                    </Link>
                </div>
            </header>

            <article className="max-w-3xl mx-auto px-6 py-10">
                <Link href={route('home')} className="text-sm text-indigo-600 hover:underline mb-6 inline-block">
                    ← Semua Artikel
                </Link>

                <p
                    className="text-xs font-semibold uppercase tracking-wide mb-2"
                    style={{ color: categoryColor }}
                >
                    {article.category?.name}
                </p>
                <h1 className="font-serif text-4xl font-semibold text-gray-900 mb-3 leading-tight">{article.title}</h1>
                <p className="text-sm text-gray-500 mb-6">
                    {article.user?.name} · {new Date(article.published_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })} · {readingTime} menit baca
                </p>

                {article.thumbnail && (
                    <img
                        src={`/storage/${article.thumbnail}`}
                        alt={article.title}
                        className="w-full aspect-video object-cover rounded-xl mb-8"
                    />
                )}

                <div
                    className="prose prose-gray max-w-none mb-8 text-gray-700 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                />

                {article.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-10">
                        {article.tags.map((tag) => (
                            <span key={tag.id} className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                                #{tag.name}
                            </span>
                        ))}
                    </div>
                )}

                {/* Related articles */}
                {related.length > 0 && (
                    <div className="border-t border-gray-100 pt-8 mb-10">
                        <h2 className="font-serif text-lg font-semibold text-gray-900 mb-5">
                            Artikel Terkait
                        </h2>
                        <div className="grid sm:grid-cols-3 gap-5">
                            {related.map((item) => (
                                <Link key={item.id} href={route('public.article.show', item.slug)} className="group block">
                                    <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden mb-2">
                                        {item.thumbnail ? (
                                            <img
                                                src={`/storage/${item.thumbnail}`}
                                                alt={item.title}
                                                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs">No image</div>
                                        )}
                                    </div>
                                    <p
                                        className="text-xs font-semibold uppercase tracking-wide mb-1"
                                        style={{ color: getCategoryColor(item.category?.id) }}
                                    >
                                        {item.category?.name}
                                    </p>
                                    <h3 className="font-serif text-sm font-semibold text-gray-900 leading-snug group-hover:opacity-70 transition-opacity line-clamp-2">
                                        {item.title}
                                    </h3>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {/* Comments */}
                <div className="border-t border-gray-100 pt-8">
                    <h2 className="font-semibold text-gray-900 mb-4">
                        Komentar ({article.comments.length})
                    </h2>

                    <div className="space-y-4 mb-8">
                        {article.comments.map((comment) => (
                            <div key={comment.id} className="bg-gray-50 rounded-lg p-4">
                                <p className="font-medium text-gray-900 text-sm mb-1">{comment.name}</p>
                                <p className="text-gray-600 text-sm">{comment.content}</p>
                            </div>
                        ))}
                        {article.comments.length === 0 && (
                            <p className="text-sm text-gray-400">Belum ada komentar. Jadi yang pertama!</p>
                        )}
                    </div>

                    <form onSubmit={submitComment} className="bg-white border border-gray-100 rounded-xl p-5 space-y-3">
                        <p className="text-sm font-medium text-gray-700">Tinggalkan komentar</p>
                        <div className="grid sm:grid-cols-2 gap-3">
                            <div>
                                <input
                                    type="text"
                                    placeholder="Nama"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                                {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
                            </div>
                            <div>
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                                {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
                            </div>
                        </div>
                        <div>
                            <textarea
                                rows={3}
                                placeholder="Tulis komentar..."
                                value={data.content}
                                onChange={(e) => setData('content', e.target.value)}
                                className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                            {errors.content && <p className="text-red-600 text-xs mt-1">{errors.content}</p>}
                        </div>
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
                        >
                            Kirim Komentar
                        </button>
                    </form>
                </div>
            </article>
        </div>
    );
}