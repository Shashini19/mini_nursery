import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min'
import './index.css'
import App from './App.tsx'
import type { Plant } from './types'

const plants: Plant[] = [
  {
    id: 1,
    name: 'Monstera Deliciosa',
    scientific: 'Monstera deliciosa',
    difficulty: 'Easy',
    light: 'Bright',
    water: 'Moderate',
    rarity: 'Common',
    description: 'A popular tropical plant with large, fenestrated leaves. Perfect for beginners and adds a dramatic look to any room.'
  },
  {
    id: 2,
    name: 'Blue Butterfly Pea',
    scientific: 'Clitoria ternatea',
    difficulty: 'Medium',
    light: 'Bright',
    water: 'Moderate',
    rarity: 'Uncommon',
    description: 'Beautiful flowering vine with vibrant blue flowers. Requires more attention but rewards with stunning blooms.'
  },
  {
    id: 3,
    name: 'Ghost Orchid',
    scientific: 'Epipogium aphyllum',
    difficulty: 'Hard',
    light: 'Low',
    water: 'Frequent',
    rarity: 'Rare',
    description: 'Extremely rare orchid species with delicate white flowers. A collector\'s item requiring specialized care.'
  },
  {
    id: 4,
    name: 'Pothos',
    scientific: 'Epipremnum aureum',
    difficulty: 'Easy',
    light: 'Medium',
    water: 'Low',
    rarity: 'Common',
    description: 'Hardy trailing plant perfect for hanging baskets. Can tolerate low light and irregular watering.'
  }
];

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App plants={plants} />
  </StrictMode>,
)
