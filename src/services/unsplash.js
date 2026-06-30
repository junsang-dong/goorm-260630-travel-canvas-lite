const BASE_URL = 'https://api.unsplash.com'

function getAccessKey() {
  const key = import.meta.env.VITE_UNSPLASH_ACCESS_KEY
  if (!key) throw new Error('VITE_UNSPLASH_ACCESS_KEY 환경 변수가 설정되지 않았습니다.')
  return key
}

/**
 * 여러 키워드로 Unsplash 이미지를 검색해 총 9장을 반환합니다.
 *
 * @param {string[]} keywords - 검색 키워드 배열
 * @returns {Promise<Array<{id: string, url: string, thumb: string, alt: string, photographer: string, photographerUrl: string}>>}
 */
export async function searchImages(keywords) {
  const accessKey = getAccessKey()
  const query = keywords.slice(0, 2).join(' ')

  const res = await fetch(
    `${BASE_URL}/search/photos?query=${encodeURIComponent(query)}&per_page=9&orientation=landscape`,
    { headers: { Authorization: `Client-ID ${accessKey}` } },
  )

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.errors?.[0] ?? `Unsplash API 오류 (${res.status})`)
  }

  const data = await res.json()

  return data.results.map((photo) => ({
    id: photo.id,
    url: photo.urls.regular,
    thumb: photo.urls.small,
    alt: photo.alt_description ?? query,
    photographer: photo.user.name,
    photographerUrl: photo.user.links.html,
  }))
}
