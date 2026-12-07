import { useEffect, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Placeholder } from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import { writingThemes } from "../writingThemes";
import {
    Bold,
    Italic,
    Underline as UnderlineIcon,
    Heading1,
    Heading2,
    AlignLeft,
    AlignCenter,
    AlignRight,
    Undo2,
    Redo2,
} from 'lucide-react'

function RichTextEditor({ value, onChange, theme, fontFamily, fontSize, }) {
    const selectedTheme = writingThemes.find((item) => item.id === theme) || writingThemes[0]
    const colors = selectedTheme.colors
    const [, setEditorRevision] = useState(0)
    const editor = useEditor({
        extensions: [
            StarterKit,
            Placeholder.configure({
                placeholder: 'Let your thoughts find their own rhythm...',
            }),
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
        ],
        content: value || '',
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML())
        },
        onSelectionUpdate: () => {
            setEditorRevision((previous) => previous + 1)
        },
        onTransaction: () => {
            setEditorRevision((previous) => previous + 1)
        },
        editorProps: {
            attributes: {
                class: 'writing-prose focus:outline-none min-h-[420px] px-8 py-8 font-reading text-base leading-8 text-[var(--writing-text)] [&_h1]:font-display [&_h1]:text-4xl [&_h1]:font-semibold [&_h1]:mb-4 [&_h1]:text-[var(--writing-heading)] [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-medium [&_h2]:mb-3 [&_h2]:text-[var(--writing-heading)] [&_p]:mb-3',
            },
        },
    })

    useEffect(() => {
        if (editor && value !== editor.getHTML()) {
            editor.commands.setContent(value || '', {
                emitUpdate: false,
            })
        }

    }, [editor, value])
    if (!editor) return null
    const tools = [
        {
            label: 'Bold',
            icon: Bold,
            action: () =>
                editor.chain().focus().toggleBold().run(),
            active: editor.isActive('bold'),
        },
        {
            label: 'Italic',
            icon: Italic,
            action: () => 
                editor.chain().focus().toggleItalic().run(),
            active: editor.isActive('italic'),
        },
        {
            label: 'Underline',
            icon: UnderlineIcon,
            action: () => 
                editor.chain().focus().toggleUnderline().run(),
            active: editor.isActive('underline'),
        },
        {
            label: 'heading 1',
            icon: Heading1,
            action: () => 
                editor.chain().focus().toggleHeading({ level: 1 }).run(),
            active: editor.isActive('heading', { level: 1 }),
        },
        {
            label: 'heading 2',
            icon: Heading2,
            action: () => 
                editor.chain().focus().toggleHeading({ level: 2 }).run(),
            active: editor.isActive('heading', { level: 2 }),
        },
        
        {
            label: 'Align left',
            icon: AlignLeft,
            action: () => 
                editor.chain().focus().setTextAlign('left').run(),
            active: editor.isActive({ textAlign: 'left'}),
        },
        {
            label: 'Align center',
            icon: AlignCenter,
            action: () => 
                editor.chain().focus().setTextAlign('center').run(),
            active: editor.isActive({ textAlign: 'center' }),
        },
        {
            label: 'Align right',
            icon: AlignRight,
            action: () =>
                editor.chain().focus().setTextAlign('right').run(),
            active: editor.isActive({ textAlign: 'right' }),
        },

    ]

    return (
        <div style={{
        '--writing-background': colors.background,
        '--writing-surface': colors.surface,
        '--writing-text': colors.text,
        '--writing-heading': colors.heading,
        '--writing-muted': colors.muted,
        '--writing-border': colors.border,
        '--writing-accent': colors.accent,
    }}
    className="overflow-hidden rounded-2xl border border-[var(--writing-border)] bg-[var(--writing-background)] text-[var(--writing-text)] shadow-sm">
            <div className="flex flex-wrap items-center gap-1 border-b border-[var(--writing-border)] bg-[var(--writing-surface)] px-4 py-3">
                {tools.map(({ label, icon: Icon, action, active }) => (
                   <button
                      key={label}
                      type="button"
                      title={label}
                      aria-label={label}
                      aria-pressed={active}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={action}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
                        active
                            ? 'bg-[var(--writing-border)] text-[var(--writing-heading)]'
                            : 'text-[var(--writing-muted)] hover:bg-[var(--writing-border)] hover:text-[var(--writing-heading)]'
                        }`}>
                        <Icon size={17} strokeWidth={1.8} />
                      </button>

                ))}
                <div className="mx-1 h-6 w-px bg-paper-border"/>

                <button 
                   type="button"
                   title="Undo"
                   aria-label="Undo"
                   onMouseDown={(event) => event.preventDefault()}
                   onClick={() => 
                    editor.chain().focus().undo().run()
                   }
                   disabled={!editor.can().undo()}
                   className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition hover:bg-paper-border/60 hover:text-forest disabled:opacity-30">
                    <Undo2 size={17} />
                   </button>

                   <button
                      type="button"
                      title="Redo"
                      aria-label="Redo"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => 
                        editor.chain().focus().redo().run()}
                      disabled={!editor.can().redo()}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--writing-muted)] transition hover:bg-[var(--writing-border)] hover:text-[var(--writing-heading)] disabled:opacity-30">
                        <Redo2 size={17} />
                      </button>
            </div>
            <EditorContent editor={editor} />
        </div>
    )
}

export default RichTextEditor