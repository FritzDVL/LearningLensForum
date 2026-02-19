'use client'

import { useEditor } from 'prosekit/react'
import type { EditorExtension } from './extension'
import { 
  Bold, 
  Italic, 
  Heading1, 
  Heading2, 
  List, 
  ListOrdered, 
  Quote, 
  Undo, 
  Redo, 
  Code2
} from 'lucide-react'
import { clsx } from 'clsx'
import { ImageUploadPopover } from './image-upload'

export function Toolbar() {
  const editor = useEditor<EditorExtension>()

  if (!editor) return null

  const items = [
    {
      icon: Undo,
      label: 'Undo',
      onClick: () => editor.commands.undo(),
      disabled: () => !editor.commands.undo?.canExec(),
    },
    {
      icon: Redo,
      label: 'Redo',
      onClick: () => editor.commands.redo(),
      disabled: () => !editor.commands.redo?.canExec(),
    },
    {
      icon: Heading1,
      label: 'Heading 1',
      onClick: () => editor.commands.toggleHeading({ level: 1 }),
      active: () => editor.nodes.heading.isActive({ level: 1 }),
    },
    {
      icon: Heading2,
      label: 'Heading 2',
      onClick: () => editor.commands.toggleHeading({ level: 2 }),
      active: () => editor.nodes.heading.isActive({ level: 2 }),
    },
    {
      icon: Bold,
      label: 'Bold',
      onClick: () => editor.commands.toggleBold(),
      active: () => editor.marks.bold.isActive(),
    },
    {
      icon: Italic,
      label: 'Italic',
      onClick: () => editor.commands.toggleItalic(),
      active: () => editor.marks.italic.isActive(),
    },
    {
      icon: List,
      label: 'Bullet List',
      onClick: () => editor.commands.toggleList({ kind: 'bullet' }),
      active: () => editor.nodes.list?.isActive({ kind: 'bullet' }) ?? false,
    },
    {
      icon: ListOrdered,
      label: 'Ordered List',
      onClick: () => editor.commands.toggleList({ kind: 'ordered' }),
      active: () => editor.nodes.list?.isActive({ kind: 'ordered' }) ?? false,
    },
    {
      icon: Quote,
      label: 'Blockquote',
      onClick: () => editor.commands.toggleBlockquote(),
      active: () => editor.nodes.blockquote.isActive(),
    },
    {
      icon: Code2,
      label: 'Code Block',
      onClick: () => editor.commands.toggleCodeBlock(),
      active: () => editor.nodes.codeBlock.isActive(),
    },
  ]

  return (
    <div className="relative sticky top-0 z-10 flex flex-wrap items-center gap-1 p-2 border-b bg-background/95 backdrop-blur">
      {items.map((item, index) => (
        <button
          key={index}
          type="button"
          onClick={(e) => {
            e.preventDefault()
            item.onClick()
          }}
          disabled={item.disabled?.()}
          className={clsx(
            'p-2 rounded-md transition-colors hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary/20',
            item.active?.() ? 'text-primary bg-muted' : 'text-muted-foreground',
            item.disabled?.() && 'opacity-50 cursor-not-allowed'
          )}
          title={item.label}
        >
          <item.icon className="w-4 h-4" />
        </button>
      ))}
      <div className="w-px h-6 mx-1 bg-border" />
      <div className="relative">
        <ImageUploadPopover />
      </div>
    </div>
  )
}
