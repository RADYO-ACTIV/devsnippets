const STORAGE_KEY = 'snippets'

export function loadSnippets(fallback) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : fallback
  } catch {
    return fallback
  }
}

export function saveSnippets(snippets) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snippets))
  } catch (err) {
    console.warn('Could not save snippets:', err)
  }
}

export function titleExists(title, existing = []) {
  const t = title.trim().toLowerCase()
  return existing.some(s => s.Title?.trim().toLowerCase() === t)
}

export function formToSnippet(form, existing = []) {
  const data = Object.fromEntries(new FormData(form))
  const snippet = {
    Title: (data.Title ?? '').trim(),
    Content: (data.Content ?? '').trimEnd(),
    Description: (data.Description ?? '').trim(),
    Language: data.Language ?? '',
    Bookmarked: false,
    OwnedByMe: true,
  }
  const missing = ['Title', 'Content', 'Language'].filter(k => !snippet[k])
  const duplicate = !!snippet.Title && titleExists(snippet.Title, existing)
  return { snippet, missing, duplicate }
}