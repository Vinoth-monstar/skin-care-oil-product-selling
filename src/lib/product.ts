export const productPhotos = [
  {
    src: '/media/oil-on-stone.webp',
    alt: 'Dr. Pradeepa’s Skin Care Oil spray bottle on warm stone beside a coconut',
    label: 'On warm stone',
  },
  {
    src: '/media/oil-front.webp',
    alt: 'Front of Dr. Pradeepa’s Skin Care Oil spray bottle',
    label: 'Front label',
  },
  {
    src: '/media/oil-front-back.webp',
    alt: 'Front and back views of the Skin Care Oil bottle on a stone plinth',
    label: 'Front and back',
  },
] as const

export const productVideo = '/media/oil-360.mp4'
export const productVideoPoster = '/media/oil-360-poster.webp'

export const clinicAddress = '18/B, Pillaiyar Koil St, Thangavel Nagar, Pattukkottai, Tamil Nadu 614601'
export const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinicAddress)}`
