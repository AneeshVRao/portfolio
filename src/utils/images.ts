// Project images only; the hero is imported directly and certificates live in public/
const allImages = import.meta.glob<{ default: string }>('../assets/images/projects/*.{png,jpg,jpeg,webp}', { eager: true })

export const getImageUrl = (imagePath: string) => {
  const key = `../assets/images/${imagePath}`
  return allImages[key]?.default || ''
}
