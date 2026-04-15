const API_KEY = process.env.GOOGLE_BOOKS_API_KEY;
const BASE_URL = 'https://www.googleapis.com/books/v1/volumes';

/**
 * Fetch books from Google Books API by subject/category
 * @param {string} subject - Book category/subject
 * @param {number} startIndex - Pagination offset
 * @param {number} maxResults - Number of results to fetch
 * @returns {Promise<{items: Array, totalItems: number}>}
 */
export async function fetchBooks(subject, startIndex = 0, maxResults = 6) {
  const params = new URLSearchParams({
    q: `subject:${subject}`,
    key: API_KEY,
    printType: 'books',
    startIndex: String(startIndex),
    maxResults: String(maxResults),
    langRestrict: 'en',
    orderBy: 'relevance',
  });

  const response = await fetch(`${BASE_URL}?${params}`);

  if (!response.ok) {
    throw new Error(`Google Books API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return {
    items: data.items || [],
    totalItems: data.totalItems || 0,
  };
}
