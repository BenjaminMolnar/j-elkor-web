import { useEffect } from 'react'

export const SITE_URL = 'https://www.j-elkor.sk'

type DocumentMeta = {
  title: string
  description?: string
  /** Cesta stránky, napr. "/" alebo "/sluzby/vratniky". */
  path?: string
}

/** Nastaví atribút na existujúcom tagu v <head> (z index.html). */
function setHeadAttr(selector: string, attr: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value)
}

/**
 * Titulok, popis a canonical stránky. Úmyselne MENÍ existujúce tagy
 * z index.html a nepridáva nové: React 19 <title>/<meta>/<link> v komponente
 * by statické tagy nenahradil, takže by v <head> boli dva canonical
 * (prvý by ukazoval na úvodnú stránku).
 */
export function useDocumentMeta({ title, description, path }: DocumentMeta) {
  useEffect(() => {
    document.title = title
    if (description) {
      setHeadAttr('meta[name="description"]', 'content', description)
    }
    if (path) {
      setHeadAttr('link[rel="canonical"]', 'href', SITE_URL + path)
    }
  }, [title, description, path])
}
