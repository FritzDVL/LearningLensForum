'use client'

import { useState, useRef } from 'react'
import { useEditor } from 'prosekit/react'
import { Image as ImageIcon, Upload, Loader2, Link as LinkIcon } from 'lucide-react'
import type { EditorExtension } from './extension'
import { clsx } from 'clsx'

export function ImageUploadPopover() {
  const editor = useEditor<EditorExtension>()
  const [isOpen, setIsOpen] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [url, setUrl] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !editor) return

    setUploading(true)
    
    // Simulate upload to IPFS/Grove
    // In a real app, this would be: 
    // const cid = await uploadToIpfs(file)
    // const gatewayUrl = `https://ipfs.io/ipfs/${cid}`
    
    try {
      // Mock delay
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const blobUrl = URL.createObjectURL(file)
      editor.commands.insertImage({ src: blobUrl })
      setIsOpen(false)
    } finally {
      setUploading(false)
    }
  }

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (url && editor) {
      editor.commands.insertImage({ src: url })
      setIsOpen(false)
      setUrl('')
    }
  }

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="p-2 rounded-md transition-colors hover:bg-muted text-muted-foreground"
        title="Insert Image"
      >
        <ImageIcon className="w-4 h-4" />
      </button>
    )
  }

  return (
    <div className="absolute top-12 left-0 z-50 w-72 p-4 bg-white border rounded-lg shadow-xl dark:bg-gray-950 dark:border-gray-800 animate-in fade-in zoom-in-95 duration-200">
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-medium">Insert Image</h3>
        
        <div className="flex flex-col gap-2">
          <label className="text-xs text-muted-foreground">Upload from computer</label>
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-2 px-3 py-2 text-sm border-2 border-dashed rounded-md hover:bg-muted transition-colors disabled:opacity-50"
          >
            {uploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            <span>{uploading ? 'Uploading...' : 'Choose File'}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="px-2 bg-background text-muted-foreground">Or</span>
          </div>
        </div>

        <form onSubmit={handleUrlSubmit} className="flex flex-col gap-2">
          <label className="text-xs text-muted-foreground">Image URL</label>
          <div className="flex gap-2">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/image.png"
              className="flex-1 px-3 py-1.5 text-sm border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <button
              type="submit"
              disabled={!url}
              className="p-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              <LinkIcon className="w-4 h-4" />
            </button>
          </div>
        </form>

        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="text-xs text-center text-muted-foreground hover:underline"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
