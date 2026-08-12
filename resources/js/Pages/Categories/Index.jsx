import { Head, useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useState } from 'react';

export default function Index({ categories }) {
    const [editingId, setEditingId] = useState(null);
    const { data, setData, post, put, processing, errors, reset } = useForm({ name: '' });

    function submitCreate(e) {
        e.preventDefault();
        post(route('categories.store'), { onSuccess: () => reset() });
    }

    function startEdit(category) {
        setEditingId(category.id);
        setData('name', category.name);
    }

    function submitEdit(e, id) {
        e.preventDefault();
        put(route('categories.update', id), {
            onSuccess: () => {
                setEditingId(null);
                reset();
            },
        });
    }

    function handleDelete(id, name) {
        if (confirm(`Hapus kategori "${name}"?`)) {
            router.delete(route('categories.destroy', id));
        }
    }

    return (
        <AuthenticatedLayout>
            <Head title="Kategori" />

            <div className="px-8 py-8 max-w-2xl mx-auto">
                <div className="mb-8">
                    <p className="font-mono text-xs tracking-widest text-indigo-600 uppercase mb-1">
                        Kategori · {categories.length} total
                    </p>
                    <h1 className="text-2xl font-semibold text-gray-900">Kelola Kategori</h1>
                </div>

                <form onSubmit={submitCreate} className="flex gap-2 mb-6">
                    <input
                        type="text"
                        placeholder="Nama kategori baru"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className="flex-1 border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
                    />
                    <button
                        type="submit"
                        disabled={processing}
                        className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-sm"
                    >
                        Tambah
                    </button>
                </form>
                {errors.name && <p className="text-red-600 text-sm mb-4 -mt-4">{errors.name}</p>}

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y divide-gray-100 overflow-hidden">
                    {categories.map((cat) => (
                        <div key={cat.id} className="flex items-center justify-between px-5 py-3.5">
                            {editingId === cat.id ? (
                                <form onSubmit={(e) => submitEdit(e, cat.id)} className="flex gap-2 flex-1">
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        autoFocus
                                    />
                                    <button type="submit" className="text-sm text-indigo-600 font-medium hover:text-indigo-800">Simpan</button>
                                    <button type="button" onClick={() => setEditingId(null)} className="text-sm text-gray-500 hover:text-gray-700">Batal</button>
                                </form>
                            ) : (
                                <>
                                    <div>
                                        <span className="font-medium text-gray-900">{cat.name}</span>
                                        <span className="text-gray-400 text-sm ml-2">{cat.articles_count} artikel</span>
                                    </div>
                                    <div className="flex gap-4 text-sm">
                                        <button onClick={() => startEdit(cat)} className="text-indigo-600 hover:text-indigo-800 font-medium">Edit</button>
                                        <button onClick={() => handleDelete(cat.id, cat.name)} className="text-red-600 hover:text-red-800 font-medium">Hapus</button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                    {categories.length === 0 && (
                        <p className="px-5 py-10 text-center text-gray-400 text-sm">Belum ada kategori. Tambahkan lewat form di atas.</p>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}