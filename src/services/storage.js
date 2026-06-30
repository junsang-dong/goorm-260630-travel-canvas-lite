const STORAGE_KEY = 'travelcanvas_stories'

/** @returns {import('../types').Story[]} */
export function getStories() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
  } catch {
    return []
  }
}

/** @param {import('../types').Story} story */
export function saveStory(story) {
  const stories = getStories()
  stories.unshift(story)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stories))
}

/** @param {string} id */
export function getStoryById(id) {
  return getStories().find((s) => s.id === id) ?? null
}

/** @param {string} id */
export function deleteStory(id) {
  const stories = getStories().filter((s) => s.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stories))
}
