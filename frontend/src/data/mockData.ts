import type { Business, Category } from '../types'

export const businesses: Business[] = [
  { id:'1', slug:'liwa-heritage-dates', name:'Liwa Heritage Dates', nameAr:'تمور تراثية من ليوا', category:'Dates and Honey', location:'Liwa Oasis', description:'A fictional demonstration of premium Emirati dates, date products and warm local hospitality.', image:'https://images.unsplash.com/photo-1771231591559-d19c89ad118a?auto=format&fit=crop&w=900&q=85', rating:4.9, reviews:128, lat:23.1325, lng:53.7546, verified:false, hours:'9:00 AM – 10:00 PM', phones:['971500000001'] },
  { id:'2', slug:'al-dhafra-honey-house', name:'Al Dhafra Honey House', nameAr:'بيت عسل الظفرة', category:'Dates and Honey', location:'Madinat Zayed', description:'A fictional honey shop showcasing Sidr honey and regional bee products.', image:'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=900&q=85', rating:4.8, reviews:94, lat:23.6528, lng:53.6537, verified:false, hours:'8:00 AM – 11:00 PM' },
  { id:'3', slug:'desert-oud-boutique', name:'Desert Oud Boutique', nameAr:'بوتيك عود الصحراء', category:'Perfumes and Oud', location:'Madinat Zayed', description:'A fictional boutique presenting traditional perfumes, oud and incense.', image:'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85', rating:4.9, reviews:76, lat:23.6536, lng:53.6552, verified:false, hours:'10:00 AM – 10:00 PM' },
  { id:'4', slug:'emirati-craft-corner', name:'Emirati Craft Corner', nameAr:'ركن الحرف الإماراتية', category:'Handicrafts', location:'Al Gharbia', description:'A fictional demonstration of palm-weaving and traditional Emirati crafts.', image:'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=85', rating:4.7, reviews:61, verified:false },
  { id:'5', slug:'oasis-farm-experiences', name:'Oasis Farm Experiences', nameAr:'مزارع تجربة الواحات', category:'Farms and Experiences', location:'Liwa Oasis', description:'A fictional farm experience focused on date palms and desert heritage.', image:'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=85', rating:4.8, reviews:52, lat:23.1042, lng:53.7485, verified:false },
]

export const categories: Category[] = [
  { name:'Dates and Honey', image:'https://images.unsplash.com/photo-1648288725055-5ba4063355b9?auto=format&fit=crop&w=600&q=80', icon:'🌴' },
  { name:'Perfumes and Oud', image:'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?auto=format&fit=crop&w=600&q=80', icon:'◈' },
  { name:'Handicrafts', image:'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=600&q=80', icon:'⌁' },
  { name:'Traditional Food', image:'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80', icon:'♨' },
  { name:'Farms and Experiences', image:'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80', icon:'☀' },
  { name:'Local Shops', image:'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80', icon:'▦' },
]
