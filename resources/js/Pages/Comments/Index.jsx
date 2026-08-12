import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index({ comments }) {
    function approve(id) {
        router.patch(route('comments.approve', id));
    }

    function reject(id) {
        router.patch(route('comments.reject', id));
    }

    function destroy(id) {
        if (confirm('Hapus komentar ini secara permanen?')) {
            router.delete(route('comments.destroy', id));
        }
    }

    return (
        <AuthenticatedLayout>
            <Head title="Komentar" />

            <div className="px-8 py-8 max-w-4xl mx-auto">
                <div className="mb-8">
                    <p className="font-mono text-xs tracking-widest text-indigo-600 uppercase mb-1">
                        Komentar · {comments.total} total
                    </p>
                    <h1 className="text-2xl font-semibold text-gray-900">Moderasi Komentar</h1>
                </div>

                {comments.data.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 px-6 py-16 text-center">
                        <p className="text-gray-900 font-medium mb-1">Belum ada komentar</p>
                        <p className="text-gray-500 text-sm">Komentar dari pengunjung bakal muncul di sini.</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {comments.data.map((comment) => (
                            <div key={comment.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <span className="font-medium text-gray-900">{comment.name}</span>
                                        <span className="text-gray-400 text-sm ml-2">{comment.email}</span>
                                    </div>
                                    <span
                                        className={`px-2.5 py-1 rounded-full text-xs font-medium shrink-0 ${
                                            comment.is_approved
                                                ? 'bg-green-50 text-green-700 ring-1 ring-green-600/20'
                                                : 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20'
                                        }`}
                                    >
                                        {comment.is_approved ? 'Disetujui' : 'Menunggu'}
                                    </span>
                                </div>

                                <p className="text-gray-700 text-sm mb-3">{comment.content}</p>

                                <p className="text-xs text-gray-400 mb-3">
                                    Pada artikel:{' '}
                                    <Link
                                        href={route('public.article.show', comment.article.slug)}
                                        target="_blank"
                                        className="text-indigo-600 hover:underline"
                                    >
                                        {comment.article.title}
                                    </Link>
                                </p>

                                <div className="flex gap-3 text-sm pt-3 border-t border-gray-100">
                                    {!comment.is_approved ? (
                                        <button onClick={() => approve(comment.id)} className="text-green-600 hover:text-green-800 font-medium">
                                            Setujui
                                        </button>
                                    ) : (
                                        <button onClick={() => reject(comment.id)} className="text-amber-600 hover:text-amber-800 font-medium">
                                            Batalkan Persetujuan
                                        </button>
                                    )}
                                    <button onClick={() => destroy(comment.id)} className="text-red-600 hover:text-red-800 font-medium">
                                        Hapus
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {comments.data.length > 0 && (
                    <div className="mt-6 flex justify-center gap-1.5">
                        {comments.links.map((link, i) => (
                            <button
                                key={i}
                                disabled={!link.url}
                                onClick={() => link.url && router.get(link.url)}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={`px-3 py-1.5 rounded-lg border text-sm transition-colors ${
                                    link.active
                                        ? 'bg-indigo-600 text-white border-indigo-600'
                                        : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                                } ${!link.url ? 'opacity-40 cursor-not-allowed' : ''}`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}