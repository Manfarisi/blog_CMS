import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

const navItems = [
    { name: 'Dashboard', href: 'dashboard', match: 'dashboard' },
    { name: 'Artikel', href: 'articles.index', match: 'articles.' },
    { name: 'Kategori', href: 'categories.index', match: 'categories.', adminOnly: true },
    { name: 'Tags', href: 'tags.index', match: 'tags.', adminOnly: true },
    { name: 'Komentar', href: 'comments.index', match: 'comments.' },
    { name: 'User', href: 'users.index', match: 'users.', adminOnly: true },
];

export default function AuthenticatedLayout({ children }) {
    const { auth, ziggy } = usePage().props;
    const user = auth?.user;
    const currentRoute = ziggy?.location || '';
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    return (
        <div className="min-h-screen flex" style={{ background: '#F5F6FA' }}>
            {/* Sidebar */}
            <aside
                className="w-64 shrink-0 flex flex-col text-white"
                style={{ background: '#1B1F3B' }}
            >
                <div className="px-6 py-6 border-b border-white/10">
                    <p className="font-mono text-[11px] tracking-widest text-indigo-300 uppercase">
                        Blog CMS
                    </p>
                    <p className="text-lg font-semibold mt-0.5">Redaksi</p>
                </div>

                <nav className="flex-1 px-3 py-4 space-y-1">
                    {navItems
                        .filter((item) => !item.adminOnly || user?.role === 'admin')
                        .map((item) => {
                            const isActive = route().current(item.match + '*');
                            return (
                                <Link
                                    key={item.href}
                                    href={route(item.href)}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive
                                        ? 'bg-indigo-600 text-white'
                                        : 'text-indigo-100/70 hover:bg-white/5 hover:text-white'
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                </nav>

                <div className="px-3 py-4 border-t border-white/10">
                    <div className="relative">
                        <button
                            onClick={() => setUserMenuOpen(!userMenuOpen)}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-left"
                        >
                            <span className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-sm font-semibold shrink-0">
                                {user?.name?.charAt(0).toUpperCase()}
                            </span>
                            <span className="flex-1 min-w-0">
                                <span className="block text-sm font-medium truncate">{user?.name}</span>
                                <span className="block text-xs text-indigo-200/60 capitalize">{user?.role}</span>
                            </span>
                        </button>

                        {userMenuOpen && (
                            <div className="absolute bottom-full mb-2 left-0 right-0 bg-white rounded-lg shadow-lg overflow-hidden text-gray-800">
                                <Link
                                    href={route('profile.edit')}
                                    className="block px-4 py-2 text-sm hover:bg-gray-50"
                                >
                                    Profil
                                </Link>
                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 text-red-600"
                                >
                                    Keluar
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </aside>

            {/* Main content */}
            <div className="flex-1 min-w-0">
                <main>{children}</main>
            </div>
        </div>
    );
}