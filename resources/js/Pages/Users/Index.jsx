import { Head, useForm, router, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useState } from 'react';

export default function Index({ users }) {
    const { auth } = usePage().props;
    const currentUser = auth?.user;

    const [showCreateForm, setShowCreateForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const createForm = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: 'editor',
    });

    const editForm = useForm({
        name: '',
        email: '',
        role: 'editor',
        password: '',
        password_confirmation: '',
    });

    function submitCreate(e) {
        e.preventDefault();
        createForm.post(route('users.store'), {
            onSuccess: () => {
                createForm.reset();
                setShowCreateForm(false);
            },
        });
    }

    function startEdit(user) {
        setEditingId(user.id);
        editForm.setData({
            name: user.name,
            email: user.email,
            role: user.role,
            password: '',
            password_confirmation: '',
        });
    }

    function submitEdit(e, id) {
        e.preventDefault();
        editForm.put(route('users.update', id), {
            onSuccess: () => {
                setEditingId(null);
                editForm.reset();
            },
        });
    }

    function handleDelete(id, name) {
        if (confirm(`Hapus user "${name}"? Tindakan ini tidak bisa dibatalkan.`)) {
            router.delete(route('users.destroy', id));
        }
    }

    return (
        <AuthenticatedLayout>
            <Head title="User" />

            <div className="px-8 py-8 max-w-3xl mx-auto">
                <div className="flex items-start justify-between mb-8">
                    <div>
                        <p className="font-mono text-xs tracking-widest text-indigo-600 uppercase mb-1">
                            User · {users.length} total
                        </p>
                        <h1 className="text-2xl font-semibold text-gray-900">Kelola User</h1>
                    </div>
                    <button
                        onClick={() => setShowCreateForm(!showCreateForm)}
                        className="inline-flex items-center gap-1.5 bg-indigo-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
                    >
                        {showCreateForm ? 'Batal' : '+ User Baru'}
                    </button>
                </div>

                {/* Create form */}
                {showCreateForm && (
                    <form onSubmit={submitCreate} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4 mb-6">
                        <p className="font-medium text-gray-900 mb-2">Tambah User Baru</p>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block mb-1.5 text-sm font-medium text-gray-700">Nama</label>
                                <input
                                    type="text"
                                    value={createForm.data.name}
                                    onChange={(e) => createForm.setData('name', e.target.value)}
                                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                                {createForm.errors.name && <p className="text-red-600 text-xs mt-1.5">{createForm.errors.name}</p>}
                            </div>

                            <div>
                                <label className="block mb-1.5 text-sm font-medium text-gray-700">Email</label>
                                <input
                                    type="email"
                                    value={createForm.data.email}
                                    onChange={(e) => createForm.setData('email', e.target.value)}
                                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                                {createForm.errors.email && <p className="text-red-600 text-xs mt-1.5">{createForm.errors.email}</p>}
                            </div>

                            <div>
                                <label className="block mb-1.5 text-sm font-medium text-gray-700">Password</label>
                                <input
                                    type="password"
                                    value={createForm.data.password}
                                    onChange={(e) => createForm.setData('password', e.target.value)}
                                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                                {createForm.errors.password && <p className="text-red-600 text-xs mt-1.5">{createForm.errors.password}</p>}
                            </div>

                            <div>
                                <label className="block mb-1.5 text-sm font-medium text-gray-700">Konfirmasi Password</label>
                                <input
                                    type="password"
                                    value={createForm.data.password_confirmation}
                                    onChange={(e) => createForm.setData('password_confirmation', e.target.value)}
                                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block mb-1.5 text-sm font-medium text-gray-700">Role</label>
                            <div className="flex gap-3">
                                {['editor', 'admin'].map((role) => (
                                    <label
                                        key={role}
                                        className={`flex-1 flex items-center justify-center px-4 py-2.5 rounded-lg border text-sm font-medium cursor-pointer capitalize transition-colors ${
                                            createForm.data.role === role
                                                ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                                                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="create_role"
                                            value={role}
                                            checked={createForm.data.role === role}
                                            onChange={(e) => createForm.setData('role', e.target.value)}
                                            className="hidden"
                                        />
                                        {role}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="flex justify-end pt-2">
                            <button
                                type="submit"
                                disabled={createForm.processing}
                                className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                            >
                                Simpan User
                            </button>
                        </div>
                    </form>
                )}

                {/* User list */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y divide-gray-100 overflow-hidden">
                    {users.map((user) => (
                        <div key={user.id} className="px-5 py-4">
                            {editingId === user.id ? (
                                <form onSubmit={(e) => submitEdit(e, user.id)} className="space-y-3">
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        <div>
                                            <input
                                                type="text"
                                                placeholder="Nama"
                                                value={editForm.data.name}
                                                onChange={(e) => editForm.setData('name', e.target.value)}
                                                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            />
                                            {editForm.errors.name && <p className="text-red-600 text-xs mt-1">{editForm.errors.name}</p>}
                                        </div>
                                        <div>
                                            <input
                                                type="email"
                                                placeholder="Email"
                                                value={editForm.data.email}
                                                onChange={(e) => editForm.setData('email', e.target.value)}
                                                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            />
                                            {editForm.errors.email && <p className="text-red-600 text-xs mt-1">{editForm.errors.email}</p>}
                                        </div>
                                        <div>
                                            <input
                                                type="password"
                                                placeholder="Password baru (kosongkan jika tidak ganti)"
                                                value={editForm.data.password}
                                                onChange={(e) => editForm.setData('password', e.target.value)}
                                                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            />
                                            {editForm.errors.password && <p className="text-red-600 text-xs mt-1">{editForm.errors.password}</p>}
                                        </div>
                                        <div>
                                            <input
                                                type="password"
                                                placeholder="Konfirmasi password baru"
                                                value={editForm.data.password_confirmation}
                                                onChange={(e) => editForm.setData('password_confirmation', e.target.value)}
                                                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        {['editor', 'admin'].map((role) => (
                                            <label
                                                key={role}
                                                className={`px-3 py-1.5 rounded-lg border text-sm font-medium cursor-pointer capitalize transition-colors ${
                                                    editForm.data.role === role
                                                        ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                                                        : 'bg-white border-gray-200 text-gray-600'
                                                }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name={`edit_role_${user.id}`}
                                                    value={role}
                                                    checked={editForm.data.role === role}
                                                    onChange={(e) => editForm.setData('role', e.target.value)}
                                                    className="hidden"
                                                />
                                                {role}
                                            </label>
                                        ))}
                                    </div>

                                    <div className="flex gap-3 text-sm pt-1">
                                        <button type="submit" className="text-indigo-600 font-medium hover:text-indigo-800">Simpan</button>
                                        <button
                                            type="button"
                                            onClick={() => { setEditingId(null); editForm.reset(); }}
                                            className="text-gray-500 hover:text-gray-700"
                                        >
                                            Batal
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-sm font-semibold shrink-0">
                                            {user.name.charAt(0).toUpperCase()}
                                        </span>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-medium text-gray-900">{user.name}</span>
                                                {user.id === currentUser?.id && (
                                                    <span className="text-xs text-gray-400">(kamu)</span>
                                                )}
                                                <span
                                                    className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${
                                                        user.role === 'admin'
                                                            ? 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20'
                                                            : 'bg-gray-100 text-gray-600'
                                                    }`}
                                                >
                                                    {user.role}
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-500">{user.email} · {user.articles_count} artikel</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 text-sm shrink-0">
                                        <button onClick={() => startEdit(user)} className="text-indigo-600 hover:text-indigo-800 font-medium">
                                            Edit
                                        </button>
                                        {user.id !== currentUser?.id && (
                                            <button onClick={() => handleDelete(user.id, user.name)} className="text-red-600 hover:text-red-800 font-medium">
                                                Hapus
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}