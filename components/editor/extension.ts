import { defineBasicExtension } from 'prosekit/basic'
import { defineCodeBlock } from 'prosekit/extensions/code-block'
import { defineImage } from 'prosekit/extensions/image'
import { defineLink } from 'prosekit/extensions/link'
import { defineMention } from 'prosekit/extensions/mention'
import { definePlaceholder } from 'prosekit/extensions/placeholder'
import { union } from 'prosekit/core'
import { defineList } from 'prosekit/extensions/list'
import { defineAutocomplete } from 'prosekit/extensions/autocomplete'

export function defineExtension() {
  return union([
    defineBasicExtension(),
    definePlaceholder({ placeholder: 'Press / for commands...' }),
    defineCodeBlock(),
    defineMention(),
    defineList(),
    defineImage(),
    defineLink(),
    defineAutocomplete({
      regex: /^\/(\w*)$/,
      onMatch: () => {
        return null
      },
      canMatch: () => true,
    }),
  ])
}

export type EditorExtension = ReturnType<typeof defineExtension>
