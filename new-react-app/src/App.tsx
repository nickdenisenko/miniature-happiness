import { useState, useEffect } from 'react'
import './App.css'
import FruitSearch from './components/FruitSearch.tsx'

const MOCK_ITEMS = [
  { id: 1,   name: 'Watermelon' },
  { id: 2,   name: 'Apricot' },
  { id: 3,   name: 'Lychee' },
  { id: 4,   name: 'Cherry' },
  { id: 5,   name: 'Pomegranate' },
  { id: 6,   name: 'Banana' },
  { id: 7,   name: 'Dragon Fruit' },
  { id: 8,   name: 'Feijoa' },
  { id: 9,   name: 'Kiwi' },
  { id: 10,  name: 'Mango' },
  { id: 11,  name: 'Apple' },
  { id: 12,  name: 'Soursop' },
  { id: 13,  name: 'Blueberry' },
  { id: 14,  name: 'Tangerine' },
  { id: 15,  name: 'Fig' },
  { id: 16,  name: 'Raspberry' },
  { id: 17,  name: 'Elderberry' },
  { id: 18,  name: 'Papaya' },
  { id: 19,  name: 'Lemon' },
  { id: 20,  name: 'Guava' },
  { id: 21,  name: 'Date' },
  { id: 22,  name: 'Cantaloupe' },
  { id: 23,  name: 'Grape' },
  { id: 24,  name: 'Persimmon' },
  { id: 25,  name: 'Orange' },
  { id: 26,  name: 'Blackberry' },
  { id: 27,  name: 'Yuzu' },
  { id: 28,  name: 'Jackfruit' },
  { id: 29,  name: 'Peach' },
  { id: 30,  name: 'Honeydew' },
  { id: 31,  name: 'Pineapple' },
  { id: 32,  name: 'Quince' },
  { id: 33,  name: 'Cranberry' },
  { id: 34,  name: 'Avocado' },
  { id: 35,  name: 'Nectarine' },
  { id: 36,  name: 'Passion Fruit' },
  { id: 37,  name: 'Iyokan' },
  { id: 38,  name: 'Tamarind' },
  { id: 39,  name: 'Plum' },
  { id: 40,  name: 'Boysenberry' },
  { id: 41,  name: 'Clementine' },
  { id: 42,  name: 'Strawberry' },
  { id: 43,  name: 'Mulberry' },
  { id: 44,  name: 'Grapefruit' },
  { id: 45,  name: 'Coconut' },
  { id: 46,  name: 'Kumquat' },
  { id: 47,  name: 'Pear' },
  { id: 48,  name: 'Bilberry' },
  { id: 49,  name: 'Rambutan' },
  { id: 50,  name: 'Durian' },
  { id: 51,  name: 'Mandarin' },
  { id: 52,  name: 'Star Fruit' },
  { id: 53,  name: 'Gooseberry' },
  { id: 54,  name: 'Pomelo' },
  { id: 55,  name: 'Lime' },
  { id: 56,  name: 'Cherimoya' },
  { id: 57,  name: 'Red Currant' },
  { id: 58,  name: 'Breadfruit' },
  { id: 59,  name: 'Jujube' },
  { id: 60,  name: 'Carambola' },
  { id: 61,  name: 'Loquat' },
  { id: 62,  name: 'Melon' },
  { id: 63,  name: 'Damson' },
  { id: 64,  name: 'Physalis' },
  { id: 65,  name: 'Longan' },
  { id: 66,  name: 'Noni' },
  { id: 67,  name: 'Santol' },
  { id: 68,  name: 'Olive' },
  { id: 69,  name: 'Satsuma' },
  { id: 70,  name: 'Sapote' },
  { id: 71,  name: 'Pluot' },
  { id: 72,  name: 'Star Apple' },
  { id: 73,  name: 'Tayberry' },
  { id: 74,  name: 'Tangelo' },
  { id: 75,  name: 'Sweetsop' },
  { id: 76,  name: 'Velvet Apple' },
  { id: 77,  name: 'Acai' },
  { id: 78,  name: 'Loganberry' },
  { id: 79,  name: 'Miracle Fruit' },
  { id: 80,  name: 'Naranjilla' },
  { id: 81,  name: 'Pepino' },
  { id: 82,  name: 'Ugli Fruit' },
  { id: 83,  name: 'Salak' },
  { id: 84,  name: 'Genip' },
  { id: 85,  name: 'Sapodilla' },
  { id: 86,  name: 'Surinam Cherry' },
  { id: 87,  name: 'Pawpaw' },
  { id: 88,  name: 'Maracuya' },
  { id: 89,  name: 'Camu Camu' },
  { id: 90,  name: 'Jabuticaba' },
  { id: 91,  name: 'Mangosteen' },
  { id: 92,  name: 'Pitahaya' },
  { id: 93,  name: 'Cupuacu' },
  { id: 94,  name: 'Abiu' },
  { id: 95,  name: 'Bael' },
  { id: 96,  name: 'Calabash' },
  { id: 97,  name: 'Langsat' },
  { id: 98,  name: 'Mamey' },
  { id: 99,  name: 'Pitanga' },
  { id: 100, name: 'Monstera Deliciosa' },
]

function fetchItems() {
  return new Promise<typeof MOCK_ITEMS>(resolve =>
    setTimeout(() => resolve(MOCK_ITEMS), 1000)
  )
}

function App() {
  const [items, setItems] = useState<typeof MOCK_ITEMS>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchItems().then(data => {
      setItems(data)
      setLoading(false)
    })
  }, [])

  return (
    <>
      <h1>Find a Fruit</h1>
      {loading ? <p>Loading...</p> : <FruitSearch items={items} />}
    </>
  )
}

export default App
