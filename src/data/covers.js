import { urlsByStem } from '../utils/assets'

const coverFiles = import.meta.glob(
  '../assets/covers/*.{jpg,jpeg,png,webp,svg}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
)

export const COVERS = urlsByStem(coverFiles)

export const COVER_ALBUM = {
  abbey: 'Abbey Road',
  rubbersoul: 'Rubber Soul',
  revolver: 'Revolver',
  letitbe: 'Let It Be',
}

export const coverAlt = (theme) => {
  const album = COVER_ALBUM[theme]
  return album ? `${album} album cover` : 'Album cover'
}