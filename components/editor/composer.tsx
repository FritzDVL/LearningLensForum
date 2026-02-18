'use client'

import { createEditor, type Editor } from 'prosekit/core'
import { ProseKit, useDocChange } from 'prosekit/react'
import { BlockHandlePopover, BlockHandleDraggable } from 'prosekit/react/block-handle'
import { GripVertical } from 'lucide-react'
import { useMemo, useState, useEffect } from 'react'
import { defineExtension, type EditorExtension } from './extension'
import { markdownFromHTML, htmlFromMarkdown } from './markdown'
import { Toolbar } from './toolbar'
import { SlashMenu } from './slash-menu'
import './text-editor.css'

interface ComposerProps {
  initialMarkdown?: string
  onChange?: (markdown: string) => void
  placeholder?: string
}

export function Composer({ 
  initialMarkdown = '', 
  onChange,
  placeholder = 'Start writing your essay...' 
}: ComposerProps) {
  const [initialHtml, setInitialHtml] = useState('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    let active = true
    
    htmlFromMarkdown(initialMarkdown).then((html) => {
      if (active) {
        setInitialHtml(html)
        setMounted(true)
      }
    })

    return () => { active = false }
  }, [initialMarkdown])

  const extension = useMemo(() => defineExtension(), [])
  const editor = useMemo(() => {
    if (!mounted || !initialHtml) return null
    return createEditor({ extension, defaultContent: initialHtml })
  }, [extension, initialHtml, mounted])

  if (!mounted || !editor) {
    return (
      <div className="relative w-full border rounded-lg bg-background shadow-sm overflow-hidden min-h-[500px] flex items-center justify-center">
        <span className="text-muted-foreground">Loading editor...</span>
      </div>
    )
  }

  return (
    <div className="relative w-full border rounded-lg bg-background shadow-sm overflow-hidden">
      <ProseKit editor={editor}>
        <Toolbar />
        <div className="editor-container min-h-[500px] overflow-auto">
          <EditorView editor={editor} onChange={onChange} placeholder={placeholder} />
        </div>
        <SlashMenu />
      </ProseKit>
    </div>
  )
}

function EditorView({ 
  editor, 
  onChange,
  placeholder 
}: { 
  editor: Editor<EditorExtension>, 
  onChange?: (md: string) => void
  placeholder?: string
}) {
  useDocChange(() => {
    if (onChange) {
      // @ts-expect-error: getContent is provided by the basic extension at runtime
      const html = editor.getContent({ format: 'html' })
      markdownFromHTML(html).then(onChange)
    }
  }, { editor })

  const mountRef = useMemo(() => (node: HTMLDivElement | null) => {
    if (node) {
      editor.mount(node)
    }
  }, [editor])

  return (
    <div 
      ref={mountRef} 
      className="outline-none relative" 
      data-placeholder={placeholder}
    >
      <BlockHandlePopover className="flex items-center justify-center w-6 h-6 rounded hover:bg-muted group">
        <BlockHandleDraggable>
          <GripVertical className="w-4 h-4 text-muted-foreground group-hover:text-foreground cursor-grab active:cursor-grabbing" />
        </BlockHandleDraggable>
      </BlockHandlePopover>
    </div>
  )
}
