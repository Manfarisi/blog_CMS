export default function StatusBadge({ status }) {
    const styles = {
        published: 'bg-green-50 text-green-700 ring-1 ring-green-600/20',
        draft: 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20',
    };

    const labels = {
        published: 'Published',
        draft: 'Draft',
    };

    return (
        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
            {labels[status] || status}
        </span>
    );
}