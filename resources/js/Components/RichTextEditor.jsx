import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import { useEffect, useRef, useState } from 'react';
import { Link as LinkIcon, Image as ImageIcon, Loader2 } from 'lucide-react';

function ToolbarButton({ onClick, active, children, title }) {
    return (
        <button
            type="button"
            onClick={onClick}
            title={title}
            className={`px-2.5 py-1.5 rounded-md text-sm font-medium transition-colors ${active
                ? 'bg-indigo-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
                }`}
        >
            {children}
        </button>
    );
}

export default function RichTextEditor({ value, onChange }) {
    const editor = useEditor({
        extensions: [
            StarterKit,
            Link.configure({ openOnClick: false, autolink: true }),
            Image,
        ],
        content: value || '',
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: 'prose prose-sm max-w-none focus:outline-none min-h-[240px] px-3.5 py-3',
            },
        },
    });

    const fileInputRef = useRef(null);
    const [uploading, setUploading] = useState(false);

    // Sync kalau value berubah dari luar (misal saat load data Edit)
    useEffect(() => {
        if (editor && value !== undefined && value !== editor.getHTML()) {
            editor.commands.setContent(value || '');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value, editor]);

    if (!editor) return null;

    function addLink() {
        const url = window.prompt('Masukkan URL:');
        if (url) {
            editor.chain().focus().setLink({ href: url }).run();
        }
    }

    function triggerImageUpload() {
        fileInputRef.current?.click();
    }

    async function handleImageSelected(e) {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);

        const formData = new FormData();
        formData.append('image', file);

        try {
            const response = await fetch(route('editor.upload-image'), {
                method: 'POST',
                body: formData,
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content,
                },
            });

            if (!response.ok) throw new Error('Upload gagal');

            const data = await response.json();
            editor.chain().focus().setImage({ src: data.url }).run();
        } catch (err) {
            alert('Gagal upload gambar. Coba lagi.');
        } finally {
            setUploading(false);
            e.target.value = ''; // reset input biar bisa pilih file sama lagi
        }
    }

    return (
        <div className="border border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500">
            <div className="flex flex-wrap items-center gap-1 border-b border-gray-100 bg-gray-50/50 px-2 py-1.5">
                <ToolbarButton
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    active={editor.isActive('bold')}
                    title="Bold"
                >
                    B
                </ToolbarButton>
                <ToolbarButton
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    active={editor.isActive('italic')}
                    title="Italic"
                >
                    <em>I</em>
                </ToolbarButton>
                <ToolbarButton
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                    active={editor.isActive('strike')}
                    title="Strikethrough"
                >
                    <s>S</s>
                </ToolbarButton>

                <span className="w-px h-5 bg-gray-200 mx-1" />

                <ToolbarButton
                    onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                    active={editor.isActive('heading', { level: 2 })}
                    title="Heading"
                >
                    H2
                </ToolbarButton>
                <ToolbarButton
                    onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                    active={editor.isActive('heading', { level: 3 })}
                    title="Subheading"
                >
                    H3
                </ToolbarButton>

                <span className="w-px h-5 bg-gray-200 mx-1" />

                <ToolbarButton
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    active={editor.isActive('bulletList')}
                    title="Bullet List"
                >
                    • List
                </ToolbarButton>
                <ToolbarButton
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    active={editor.isActive('orderedList')}
                    title="Numbered List"
                >
                    1. List
                </ToolbarButton>
                <ToolbarButton
                    onClick={() => editor.chain().focus().toggleBlockquote().run()}
                    active={editor.isActive('blockquote')}
                    title="Quote"
                >
                    " Quote
                </ToolbarButton>

                <span className="w-px h-5 bg-gray-200 mx-1" />

                <ToolbarButton onClick={addLink} active={editor.isActive('link')} title="Link">
    <LinkIcon className="w-4 h-4" />
</ToolbarButton>

<ToolbarButton onClick={triggerImageUpload} title="Upload Gambar" disabled={uploading}>
    {uploading ? (
        <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
    ) : (
        <ImageIcon className="w-4 h-4" />
    )}
</ToolbarButton>

<input
    type="file"
    accept="image/*"
    ref={fileInputRef}
    onChange={handleImageSelected}
    className="hidden"
/>
            </div>

            <EditorContent editor={editor} />
        </div>
    );
}