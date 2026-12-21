import { useEffect } from 'react'

type DesignFontStylesheetProps = {
  design: string
  href: string
}

export function DesignFontStylesheet({ design, href }: DesignFontStylesheetProps) {
  useEffect(() => {
    const stylesheet = document.createElement('link')
    stylesheet.rel = 'stylesheet'
    stylesheet.href = href
    stylesheet.dataset.dreamzDesignFonts = design
    document.head.appendChild(stylesheet)

    return () => stylesheet.remove()
  }, [design, href])

  return null
}
