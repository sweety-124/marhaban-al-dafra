export type Business = {
  id: string
  slug: string
  name: string
  nameAr: string
  category: string
  location: string
  description: string
  image: string
  rating: number
  reviews: number
  lat?: number
  lng?: number
  phones?: string[]
  hours?: string
  verified?: boolean
}

export type Category = {
  name: string
  image: string
  icon: string
}

export type ListingActions = {
  saved: string[]
  toggle: (slug: string) => void
}
