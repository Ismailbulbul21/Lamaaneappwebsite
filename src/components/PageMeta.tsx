import { useLayoutEffect } from 'react'
import {
  DEFAULT_META_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from '../config/site'

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

type PageMetaProps = {
  title: string
  description?: string
  path: string
}

export function PageMeta({
  title,
  description = DEFAULT_META_DESCRIPTION,
  path,
}: PageMetaProps) {
  const fullTitle = `${title} · ${SITE_NAME}`
  const canonical = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`

  useLayoutEffect(() => {
    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:site_name', SITE_NAME)
    setMeta('name', 'twitter:card', 'summary')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setLink('canonical', canonical)
  }, [fullTitle, description, canonical])

  return null
}
