const BASE_URL = import.meta.env.VITE_API_BASE_URL

async function fetchItem(url, options = {}) {
  try {
    const response = await fetch(url, options)

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Fetch Error:', error)
    throw error
  }
}

export function getProducts(limit = 4, skip = 0) {
  return fetchItem(
    `${BASE_URL}/products?limit=${limit}&skip=${skip}`
  )
}

export function getProductById(id) {
  return fetchItem(`${BASE_URL}/products/${id}`)
}

export function searchProducts(query) {
  return fetchItem(
    `${BASE_URL}/products/search?q=${encodeURIComponent(query)}`
  )
}

export function getCategories() {
  return fetchItem(`${BASE_URL}/products/categories`)
}

export function getCategoriesByProduct(params) {
  return fetchItem(`${BASE_URL}/products/category/${params}`)
}

export default {
  getProducts,
  getProductById,
  searchProducts,
  getCategories,
  getCategoriesByProduct,
}