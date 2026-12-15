import axios from 'axios'

const CACHE_DURATION = 15_000
const cache = new Map()

function getCached(key, load) {
  const cached = cache.get(key)
  if (cached?.value && cached.expiresAt > Date.now()) {
    return Promise.resolve(cached.value)
  }
  if (cached?.promise) return cached.promise

  const promise = load().then(
    (value) => {
      cache.set(key, { value, expiresAt: Date.now() + CACHE_DURATION })
      return value
    },
    (error) => {
      cache.delete(key)
      throw error
    }
  )

  cache.set(key, { promise })
  return promise
}

const base = import.meta.env.VITE_beckend_base_URL

export function getPublicProducts() {
  return getCached('products', async () => {
    const response = await axios.get(base + '/product/public')
    return Array.isArray(response.data?.products) ? response.data.products : []
  })
}

export function getPublicSellers() {
  return getCached('sellers', async () => {
    const response = await axios.get(base + '/sellers/public')
    return Array.isArray(response.data?.data) ? response.data.data : []
  })
}
