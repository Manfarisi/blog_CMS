import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Edit({ article, categories, tags }) {
    const { data, setData, post, processing, errors } = useForm({
        title: article.title,
        category_id: article.category_id,
        content: article.content,
        thumbnail: null,
        status: article.status,
        meta_title: article.meta_title || '',
        meta_description: article.meta_description || '',
        tags: article.tags.map((t) => t.id),
        _method: 'put',
    });

    function submit(e) {
        e.preventDefault();
        post(route('articles.update', article.id), { forceFormData: true });
    }

    function toggleTag(id) {
        setData('tags',
            data.tags.includes(id)
                ? data.tags.filter((t) => t !== id)
                : [...data.tags, id]
        );
    }

    return (
        <AuthenticatedLayout>
            <Head title="Edit Artikel" />

            <div className="px-8 py-8 max-w-3xl mx-auto">
                <div className="mb-8">
                    <Link href={route('articles.index')} className="text-sm text-indigo-600 hover:underline">
                        ← Kembali ke Daftar Artikel
                    </Link>
                    <p className="font-mono text-xs tracking-widest text-indigo-600 uppercase mt-3 mb-1">
                        Edit Artikel
                    </p>
                    <h1 className="text-2xl font-semibold text-gray-900">{article.title}</h1>
                </div>

                <form onSubmit={submit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-5">
                    <div>
                        <label className="block mb-1.5 text-sm font-medium text-gray-700">Judul</label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                        {errors.title && <p className="text-red-600 text-xs mt-1.5">{errors.title}</p>}
                    </div>

                    <div>
                        <label className="block mb-1.5 text-sm font-medium text-gray-700">Kategori</label>
                        <select
                            value={data.category_id}
                            onChange={(e) => setData('category_id', e.target.value)}
                            className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
                        >
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                        {errors.category_id && <p className="text-red-600 text-xs mt-1.5">{errors.category_id}</p>}
                    </div>

                    <div>
                        <label className="block mb-1.5 text-sm font-medium text-gray-700">Konten</label>
                        <textarea
                            rows={10}
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                        {errors.content && <p className="text-red-600 text-xs mt-1.5">{errors.content}</p>}
                    </div>

                    <div>
                        <label className="block mb-1.5 text-sm font-medium text-gray-700">
                            Thumbnail
                            {article.thumbnail && <span className="text-gray-400 font-normal"> — kosongkan kalau tidak ganti</span>}
                        </label>
                        {article.thumbnail && (
                            <img
                                src={`/storage/${article.thumbnail}`}
                                alt="Thumbnail saat ini"
                                className="w-32 h-20 object-cover rounded-lg mb-2 border border-gray-200"
                            />
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setData('thumbnail', e.target.files[0])}
                            className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-indigo-50 file:text-indigo-700 file:text-sm file:font-medium hover:file:bg-indigo-100"
                        />
                        {errors.thumbnail && <p className="text-red-600 text-xs mt-1.5">{errors.thumbnail}</p>}
                    </div>

                    <div>
                        <label className="block mb-1.5 text-sm font-medium text-gray-700">Tags</label>
                        <div className="flex flex-wrap gap-2">
                            {tags.map((tag) => (
                                <button
                                    type="button"
                                    key={tag.id}
                                    onClick={() => toggleTag(tag.id)}
                                    className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                                        data.tags.includes(tag.id)
                                            ? 'bg-indigo-600 text-white border-indigo-600'
                                            : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300'
                                    }`}
                                >
                                    {tag.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pt-2 border-t border-gray-100">
                        <p className="font-mono text-xs tracking-widest text-gray-400 uppercase mb-4 pt-4">
                            SEO
                        </p>

                        <div className="space-y-4">
                            <div>
                                <label className="block mb-1.5 text-sm font-medium text-gray-700">Meta Title</label>
                                <input
                                    type="text"
                                    value={data.meta_title}
                                    onChange={(e) => setData('meta_title', e.target.value)}
                                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block mb-1.5 text-sm font-medium text-gray-700">Meta Description</label>
                                <textarea
                                    rows={2}
                                    value={data.meta_description}
                                    onChange={(e) => setData('meta_description', e.target.value)}
                                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-2 border-t border-gray-100">
                        <label className="block mb-1.5 text-sm font-medium text-gray-700 pt-4">Status</label>
                        <div className="flex gap-3">
                            {['draft', 'published'].map((status) => (
                                <label
                                    key={status}
                                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium cursor-pointer transition-colors ${
                                        data.status === status
                                            ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                                            : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name="status"
                                        value={status}
                                        checked={data.status === status}
                                        onChange={(e) => setData('status', e.target.value)}
                                        className="hidden"
                                    />
                                    {status === 'draft' ? 'Draft' : 'Published'}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <Link
                            href={route('articles.index')}
                            className="px-5 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
                        >
                            Batal
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-sm"
                        >
                            Update Artikel
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}