import { useEffect } from 'react'

const DEFAULT_SITE_NAME = 'LocalMart'

function setMeta(attributeName, attributeValue, value) {
  let element = document.head.querySelector(`meta[${attributeName}="${attributeValue}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attributeName, attributeValue)
    document.head.appendChild(element)
  }
  element.setAttribute('content', value)
}

function setJsonLd(id, data) {
  let element = document.getElementById(id)
  if (!data) {
    element?.remove()
    return
  }
  if (!element) {
    element = document.createElement('script')
    element.id = id
    element.type = 'application/ld+json'
    document.head.appendChild(element)
  }
  element.textContent = JSON.stringify(data)
}

function getSiteUrl() {
  const configured = import.meta.env.VITE_SITE_URL?.trim()
  if (configured) return configured.replace(/\/+$/, '')
  if (typeof window !== 'undefined') return window.location.origin
  return ''
}

export default function SEO({
  title,
  description,
  path,
  image = '/social-share.svg',
  noindex = false,
  structuredData,
  type = 'website',
}) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${DEFAULT_SITE_NAME}` : `${DEFAULT_SITE_NAME} - Local Seller Marketplace`
    const fullDescription = description || 'Discover products and verified local sellers in your city with LocalMart.'
    const siteUrl = getSiteUrl()
    const cleanPath = path || window.location.pathname
    const canonical = `${siteUrl}${cleanPath === '/' ? '/' : cleanPath}`
    const fullImage = image.startsWith('http') ? image : `${siteUrl}${image}`

    document.title = fullTitle
    setMeta('name', 'description', fullDescription)
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', fullDescription)
    setMeta('property', 'og:image', fullImage)
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:type', type)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', fullDescription)
    setMeta('name', 'twitter:image', fullImage)

    let canonicalElement = document.head.querySelector('link[rel="canonical"]')
    if (!canonicalElement) {
      canonicalElement = document.createElement('link')
      canonicalElement.rel = 'canonical'
      document.head.appendChild(canonicalElement)
    }
    canonicalElement.href = canonical

    setJsonLd('seo-structured-data', structuredData || null)
  }, [title, description, path, image, noindex, structuredData, type])

  return null
}
