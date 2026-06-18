const PRODUCT_API_URL = import.meta.env.VITE_PRODUCTS_API_URL

function getPriceValue(product) {
  if (typeof product.priceValue === 'number') {
    return product.priceValue
  }

  if (typeof product.price === 'number') {
    return product.price
  }

  return Number(String(product.price ?? '').replace(/[^0-9]/g, '')) || 0
}

function normalizeProduct(product) {
  return {
    ...product,
    id: product.id,
    name: product.name ?? '이름 없는 상품',
    category: product.category ?? '기타',
    price: product.price ?? `${getPriceValue(product).toLocaleString('ko-KR')}원`,
    priceValue: getPriceValue(product),
    rating: String(product.rating ?? '0'),
    reviewCount: Number(product.reviewCount ?? 0),
    badge: product.badge ?? '추천',
    description: product.description ?? '',
    tags: Array.isArray(product.tags) ? product.tags : [],
    reviews: Array.isArray(product.reviews) ? product.reviews : [],
    image: product.image ?? '',
  }
}

function filterFallbackProducts(products, { searchTerm = '', category = '전체' } = {}) {
  const normalizedSearchTerm = searchTerm.trim().toLowerCase()

  return products.filter((product) => {
    const matchesCategory = category === '전체' || product.category === category

    if (!matchesCategory) {
      return false
    }

    if (!normalizedSearchTerm) {
      return true
    }

    const searchableText = [
      product.name,
      product.description,
      product.category,
      ...product.tags,
    ]
      .join(' ')
      .toLowerCase()

    return searchableText.includes(normalizedSearchTerm)
  }).map(normalizeProduct)
}

export async function fetchProducts({
  searchTerm = '',
  category = '전체',
  fallbackProducts = [],
} = {}) {
  if (!PRODUCT_API_URL) {
    return filterFallbackProducts(fallbackProducts, { searchTerm, category })
  }

  const params = new URLSearchParams()

  if (searchTerm.trim()) {
    params.set('q', searchTerm.trim())
  }

  if (category && category !== '전체') {
    params.set('category', category)
  }

  const requestUrl = `${PRODUCT_API_URL}${params.toString() ? `?${params}` : ''}`
  const response = await fetch(requestUrl)

  if (!response.ok) {
    throw new Error(`상품 API 요청에 실패했습니다. (${response.status})`)
  }

  const data = await response.json()

  if (Array.isArray(data)) {
    return data.map(normalizeProduct)
  }

  if (Array.isArray(data.products)) {
    return data.products.map(normalizeProduct)
  }

  throw new Error('상품 API 응답 형식이 올바르지 않습니다.')
}
