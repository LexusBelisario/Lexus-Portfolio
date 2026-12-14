export const fileStem = (path) =>
  path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()

export const urlsByStem = (files, toKey = fileStem) =>
  Object.fromEntries(
    Object.entries(files).map(([path, url]) => [toKey(path), url]),
  )