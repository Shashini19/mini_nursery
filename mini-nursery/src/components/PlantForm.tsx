import { useState } from 'react'
import type { Plant, Difficulty, Light, Water, Rarity } from '../types'
import '../styles/PlantForm.css'

interface PlantFormProps {
  onAdd: (plant: Omit<Plant, 'id'>) => void
}

export default function PlantForm({ onAdd }: PlantFormProps) {
  const [name, setName] = useState('')
  const [scientific, setScientific] = useState('')
  const [difficulty, setDifficulty] = useState<Difficulty>('Easy')
  const [light, setLight] = useState<Light>('Medium')
  const [water, setWater] = useState<Water>('Moderate')
  const [rarity, setRarity] = useState<Rarity>('Common')
  const [description, setDescription] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim()) {
      alert('Please enter a plant name')
      return
    }

    const newPlant: Omit<Plant, 'id'> = {
      name: name.trim(),
      scientific: scientific.trim(),
      difficulty,
      light,
      water,
      rarity,
      description: description.trim(),
    }

    onAdd(newPlant)

    // Reset form
    setName('')
    setScientific('')
    setDifficulty('Easy')
    setLight('Medium')
    setWater('Moderate')
    setRarity('Common')
    setDescription('')
  }

  const handleClear = () => {
    setName('')
    setScientific('')
    setDifficulty('Easy')
    setLight('Medium')
    setWater('Moderate')
    setRarity('Common')
    setDescription('')
  }

  return (
    <div className="card plant-form">
      <div className="card-body">
        <h5 className="card-title mb-3">Add New Plant</h5>

        <form onSubmit={handleSubmit}>
          <div className="row g-2">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Plant name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="col-md-6">
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Scientific name"
                value={scientific}
                onChange={(e) => setScientific(e.target.value)}
              />
            </div>
          </div>

          <div className="row g-2 mt-2">
            <div className="col-md-4">
              <select className="form-select form-select-sm" value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty)}>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div className="col-md-4">
              <select className="form-select form-select-sm" value={light} onChange={(e) => setLight(e.target.value as Light)}>
                <option value="Low">Low Light</option>
                <option value="Medium">Medium Light</option>
                <option value="Bright">Bright Light</option>
              </select>
            </div>
            <div className="col-md-4">
              <select className="form-select form-select-sm" value={water} onChange={(e) => setWater(e.target.value as Water)}>
                <option value="Low">Low Water</option>
                <option value="Moderate">Moderate Water</option>
                <option value="Frequent">Frequent Water</option>
              </select>
            </div>
          </div>

          <div className="mt-2">
            <select className="form-select form-select-sm" value={rarity} onChange={(e) => setRarity(e.target.value as Rarity)}>
              <option value="Common">Common</option>
              <option value="Uncommon">Uncommon</option>
              <option value="Rare">Rare</option>
            </select>
          </div>

          <div className="mt-2">
            <textarea
              className="form-control form-control-sm"
              rows={3}
              placeholder="Short description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>

          <div className="mt-3 d-flex gap-2">
            <button type="submit" className="btn btn-primary btn-sm">
              Add Plant
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleClear}>
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
