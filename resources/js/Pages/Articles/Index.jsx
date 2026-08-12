import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import StatusBadge from '@/Components/StatusBadge';
import { useState } from 'react';
import { usePage } from '@inertiajs/react';

export default function Index({ articles, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const { auth } = usePage().props;
    const currentUser = auth?.user;

    function handleSearch(e) {
        e.preventDefault();
        router.get(route('articles.index'), { search }, { preserveState: true });
    }

    function handleDelete(id, title) {
        if (confirm(`Hapus artikel "${title}"? Tindakan ini tidak bisa dibatalkan.`)) {
            router.delete(route('articles.destroy', id));
        }
    }

    function canManage(article) {
        return currentUser?.role === 'admin' || currentUser?.id === article.user_id;
    }

    return (
        <AuthenticatedLayout>
            <Head title="Artikel" />

            <div className="px-8 py-8 max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-start justify-between mb-8">
                    <div>
                        <p className="font-mono text-xs tracking-widest text-indigo-600 uppercase mb-1">
                            Artikel · {articles.total} total
                        </p>
                        <h1 className="text-2xl font-semibold text-gray-900">Daftar Artikel</h1>
                    </div>
                    <Link
                        href={route('articles.create')}
                        className="inline-flex items-center gap-1.5 bg-indigo-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
                    >
                        + Artikel Baru
                    </Link>
                </div>

                {/* Search */}
                <form onSubmit={handleSearch} className="mb-5">
                    <div className="relative max-w-sm">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari judul artikel..."
                            className="w-full border border-gray-200 rounded-lg pl-4 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
                        />
                    </div>
                </form>

                {/* Table card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    {articles.data.length === 0 ? (
                        <div className="px-6 py-16 text-center">
                            <p className="text-gray-900 font-medium mb-1">Belum ada artikel</p>
                            <p className="text-gray-500 text-sm mb-4">
                                {filters.search
                                    ? `Tidak ada artikel yang cocok dengan "${filters.search}"`
                                    : 'Mulai tulis artikel pertama kamu.'}
                            </p>
                            {!filters.search && (
                                <Link
                                    href={route('articles.create')}
                                    className="inline-flex text-indigo-600 text-sm font-medium hover:underline"
                                >
                                    + Buat artikel baru
                                </Link>
                            )}
                        </div>
                    ) : (
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-gray-100 bg-gray-50/50">
                                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Judul</th>
                                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Kategori</th>
                                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Penulis</th>
                                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {articles.data.map((article) => (
                                    <tr key={article.id} className="hover:bg-gray-50/60 transition-colors">
                                        <td className="px-6 py-4">
                                            <span className="font-medium text-gray-900">{article.title}</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {article.category?.name ?? '—'}
                                        </td>
                                        <td className="px-6 py-4">
                                            <StatusBadge status={article.status} />
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {article.user?.name ?? '—'}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            {canManage(article) ? (
                                                <div className="flex justify-end gap-3 text-sm">
                                                    <Link
                                                        href={route('articles.edit', article.id)}
                                                        className="text-indigo-600 hover:text-indigo-800 font-medium"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(article.id, article.title)}
                                                        className="text-red-600 hover:text-red-800 font-medium"
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            ) : (
                                                <span className="text-gray-300 text-sm">—</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Pagination */}
                {articles.data.length > 0 && (
                    <div className="mt-5 flex items-center justify-between">
                        <p className="text-sm text-gray-500">
                            Halaman {articles.current_page} dari {articles.last_page}
                        </p>
                        <div className="flex gap-1.5">
                            {articles.links.map((link, i) => (
                                <button
                                    key={i}
                                    disabled={!link.url}
                                    onClick={() => link.url && router.get(link.url)}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`px-3 py-1.5 rounded-lg border text-sm transition-colors ${link.active
                                        ? 'bg-indigo-600 text-white border-indigo-600'
                                        : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                                        } ${!link.url ? 'opacity-40 cursor-not-allowed' : ''}`}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}