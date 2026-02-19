'use client'

import { useEditor } from 'prosekit/react'
import { AutocompleteEmpty, AutocompleteItem, AutocompleteList, AutocompletePopover } from 'prosekit/react/autocomplete'
import { 
  Heading1, 
  Heading2, 
  List, 
  ListOrdered, 
  Quote, 
  Code2, 
  Image as ImageIcon 
} from 'lucide-react'
import type { EditorExtension } from './extension'

export function SlashMenu() {
  const editor = useEditor<EditorExtension>()

  const commands = [
    {
      title: 'Heading 1',
      icon: Heading1,
      command: () => editor?.commands.toggleHeading({ level: 1 }),
    },
    {
      title: 'Heading 2',
      icon: Heading2,
      command: () => editor?.commands.toggleHeading({ level: 2 }),
    },
    {
      title: 'Bullet List',
      icon: List,
      command: () => editor?.commands.toggleList({ kind: 'bullet' }),
    },
    {
      title: 'Ordered List',
      icon: ListOrdered,
      command: () => editor?.commands.toggleList({ kind: 'ordered' }),
    },
    {
      title: 'Blockquote',
      icon: Quote,
      command: () => editor?.commands.toggleBlockquote(),
    },
    {
      title: 'Code Block',
      icon: Code2,
      command: () => editor?.commands.toggleCodeBlock(),
    },
    {
      title: 'Image',
      icon: ImageIcon,
      command: () => {
        const url = window.prompt('Enter image URL')
        if (url) editor?.commands.insertImage({ src: url })
      },
    },
  ]

  return (
    <AutocompletePopover regex={/^\/(\w*)$/} className="z-50 w-64 p-1 overflow-hidden transition-all bg-white border rounded-lg shadow-xl dark:bg-gray-950 dark:border-gray-800">
      <AutocompleteList>
        <AutocompleteEmpty className="px-2 py-1.5 text-sm text-gray-500">
          No results
        </AutocompleteEmpty>
        {commands.map((cmd) => (
          <AutocompleteItem
            key={cmd.title}
            onSelect={cmd.command}
            className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-gray-100 aria-selected:text-gray-900 dark:aria-selected:bg-gray-800 dark:aria-selected:text-gray-50 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <cmd.icon className="w-4 h-4 mr-2" />
            <span>{cmd.title}</span>
          </AutocompleteItem>
        ))}
      </AutocompleteList>
    </AutocompletePopover>
  )
}
