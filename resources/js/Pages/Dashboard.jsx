import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import StatusBadge from '@/Components/StatusBadge';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';

function StatCard({ label, value, accent }) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <p className="text-sm text-gray-500 mb-1">{label}</p>
            <p className={`text-3xl font-semibold ${accent || 'text-gray-900'}`}>{value}</p>
        </div>
    );
}

export default function Dashboard({ stats, recentArticles, pendingComments, weeklyTrend }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            <div className="px-8 py-8 max-w-5xl mx-auto">
                <div className="mb-8">
                    <p className="font-mono text-xs tracking-widest text-indigo-600 uppercase mb-1">
                        Dashboard
                    </p>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Halo, {user?.name} 👋
                    </h1>
                </div>

                {/* Stat cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
                    <StatCard label="Total Artikel" value={stats.total_articles} />
                    <StatCard label="Published" value={stats.published_articles} accent="text-green-600" />
                    <StatCard label="Draft" value={stats.draft_articles} accent="text-amber-600" />
                    <StatCard label="Komentar Menunggu" value={stats.pending_comments} accent="text-amber-600" />
                    <StatCard label="Kategori" value={stats.total_categories} />
                    <StatCard label="Tags" value={stats.total_tags} />
                </div>

                {/* Weekly trend chart */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6">
                    <h2 className="font-semibold text-gray-900 mb-4">Tren 7 Hari Terakhir</h2>
                    <div style={{ width: '100%', height: 280 }}>
                        <ResponsiveContainer>
                            <LineChart data={weeklyTrend} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#F1F2F6" />
                                <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#6B7280' }} />
                                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: 8, border: '1px solid #E2E4EC', fontSize: 13 }}
                                />
                                <Legend wrapperStyle={{ fontSize: 13 }} />
                                <Line
                                    type="monotone"
                                    dataKey="artikel"
                                    name="Artikel"
                                    stroke="#4338CA"
                                    strokeWidth={2}
                                    dot={{ r: 3 }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="komentar"
                                    name="Komentar"
                                    stroke="#D97706"
                                    strokeWidth={2}
                                    dot={{ r: 3 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Recent articles */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                            <h2 className="font-semibold text-gray-900">Artikel Terbaru</h2>
                            <Link href={route('articles.index')} className="text-sm text-indigo-600 hover:underline">
                                Lihat semua
                            </Link>
                        </div>
                        <div className="divide-y divide-gray-100">
                            {recentArticles.length === 0 && (
                                <p className="px-5 py-8 text-center text-sm text-gray-400">Belum ada artikel.</p>
                            )}
                            {recentArticles.map((article) => (
                                <Link
                                    key={article.id}
                                    href={route('articles.edit', article.id)}
                                    className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50/60 transition-colors"
                                >
                                    <div className="min-w-0">
                                        <p className="font-medium text-gray-900 truncate">{article.title}</p>
                                        <p className="text-xs text-gray-500">{article.category?.name} · {article.user?.name}</p>
                                    </div>
                                    <StatusBadge status={article.status} />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Pending comments */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                            <h2 className="font-semibold text-gray-900">Komentar Menunggu</h2>
                            <Link href={route('comments.index')} className="text-sm text-indigo-600 hover:underline">
                                Lihat semua
                            </Link>
                        </div>
                        <div className="divide-y divide-gray-100">
                            {pendingComments.length === 0 && (
                                <p className="px-5 py-8 text-center text-sm text-gray-400">Tidak ada komentar menunggu moderasi.</p>
                            )}
                            {pendingComments.map((comment) => (
                                <div key={comment.id} className="px-5 py-3.5">
                                    <div className="flex items-center justify-between mb-1">
                                        <p className="font-medium text-gray-900 text-sm">{comment.name}</p>
                                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 ring-1 ring-amber-600/20">
                                            Menunggu
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 truncate">{comment.content}</p>
                                    <p className="text-xs text-gray-400 mt-1">pada "{comment.article.title}"</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}