import { useState, useMemo } from 'react'
import type { Plant, Difficulty } from './types'
import PlantList from './components/PlantList'
import PlantCard from './components/PlantCard'
import PlantForm from './components/PlantForm'
import PeopleDropdown from './components/PeopleDropdown'
import Banner from './components/Banner'
import Header from './components/Header'
import Footer from './components/Footer'
import './App.css'

interface AppProps {
  plants: Plant[]
}

function App({ plants: plantsProp }: AppProps) {
  const [plants, setPlants] = useState<Plant[]>(plantsProp)
  const [selectedId, setSelectedId] = useState<number | null>(plantsProp.length > 0 ? plantsProp[0].id : null)
  const [searchTerm, setSearchTerm] = useState('')
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'All'>('All')
  const [successMessage, setSuccessMessage] = useState('')

  const selectedPlant = plants.find(p => p.id === selectedId)

  // Use useMemo to compute filtered results
  const filteredPlants = useMemo(() => {
    return plants.filter(plant => {
      const matchesSearch =
        plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plant.scientific.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesDifficulty = difficultyFilter === 'All' || plant.difficulty === difficultyFilter

      return matchesSearch && matchesDifficulty
    })
  }, [plants, searchTerm, difficultyFilter])

  const handleAdd = (newPlant: Omit<Plant, 'id'>) => {
    const id = Math.max(...plants.map(p => p.id), 0) + 1
    const plant: Plant = { ...newPlant, id }
    setPlants([...plants, plant])
    setSelectedId(plant.id)
    setSuccessMessage(`"${plant.name}" added successfully!`)
    setTimeout(() => setSuccessMessage(''), 3000)
  }

  const handleDelete = (id: number) => {
    const plant = plants.find(p => p.id === id)
    setPlants(plants.filter(p => p.id !== id))
    if (selectedId === id) {
      setSelectedId(plants.length > 1 ? plants[0].id : null)
    }
    setSuccessMessage(`"${plant?.name}" removed successfully!`)
    setTimeout(() => setSuccessMessage(''), 3000)
  }

  const handleResetFilters = () => {
    setSearchTerm('')
    setDifficultyFilter('All')
    setSelectedId(plants.length > 0 ? plants[0].id : null)
  }

  return (
    <div className="app-container">
      <Header />

      <main className="container mb-5">
        <Banner>
          <h2 className="mb-0">Welcome to the Mini Nursery</h2>
        </Banner>

        {successMessage && (
          <div className="alert alert-success alert-dismissible fade show mb-3" role="alert">
            {successMessage}
            <button
              type="button"
              className="btn-close"
              onClick={() => setSuccessMessage('')}
            ></button>
          </div>
        )}

        <div className="row">
          {/* Left Column: Search, Filters, Plant List, People Dropdown */}
          <div className="col-md-4 mb-4">
            {/* Search */}
            <div className="mb-3">
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Search plants..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Difficulty Filter */}
            <div className="mb-3">
              <select
                className="form-select form-select-sm"
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value as Difficulty | 'All')}
              >
                <option value="All">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            {/* Reset Filters Button */}
            <div className="mb-3">
              <button className="btn btn-outline-secondary btn-sm w-100" onClick={handleResetFilters}>
                Reset Filters
              </button>
            </div>

            {/* Plant List */}
            <PlantList plants={filteredPlants} selectedId={selectedId} onSelect={setSelectedId} />

            {/* People Dropdown */}
            <div className="mt-4">
              <PeopleDropdown />
            </div>
          </div>

          {/* Right Column: Plant Form + Selected Plant Card */}
          <div className="col-md-8">
            <div className="row">
              <div className="col-12 mb-4">
                <PlantForm onAdd={handleAdd} />
              </div>
              <div className="col-12">
                {selectedPlant && <PlantCard plant={selectedPlant} onDelete={handleDelete} />}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
