import type { Plant } from './types';
import './PlantCard.css';

interface PlantCardProps {
  plant: Plant;
}

export default function PlantCard({ plant }: PlantCardProps) {
  const getDifficultyColor = (difficulty: string): string => {
    switch (difficulty) {
      case 'Easy':
        return 'success';
      case 'Medium':
        return 'warning';
      case 'Hard':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  const getRarityColor = (rarity?: string): string => {
    switch (rarity) {
      case 'Common':
        return 'info';
      case 'Uncommon':
        return 'primary';
      case 'Rare':
        return 'dark';
      default:
        return 'secondary';
    }
  };

  const getLightIcons = (light: string): string => {
    switch (light) {
      case 'Low':
        return '🌑';
      case 'Medium':
        return '🌤️';
      case 'Bright':
        return '☀️';
      default:
        return '';
    }
  };

  const getWaterIcons = (water: string): string => {
    switch (water) {
      case 'Low':
        return '💧';
      case 'Moderate':
        return '💧💧';
      case 'Frequent':
        return '💧💧💧';
      default:
        return '';
    }
  };

  return (
    <div className="card plant-card">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h5 className="card-title mb-1">{plant.name} <small className="text-muted">({plant.scientific})</small></h5>
            <p className="card-text text-muted small">{plant.description}</p>
          </div>
          <div>
            <button className="btn btn-outline-primary btn-sm me-2">View</button>
            <button className="btn btn-outline-danger btn-sm" disabled>Buy (UI-only)</button>
          </div>
        </div>

        <div className="mt-3 mb-2">
          <span className={`badge bg-${getDifficultyColor(plant.difficulty)} me-2`}>{plant.difficulty}</span>
          {plant.rarity && <span className={`badge bg-${getRarityColor(plant.rarity)}`}>{plant.rarity}</span>}
        </div>

        <div className="mt-3">
          <div className="d-flex align-items-center mb-1">
            <span className="me-2">Light</span>
            <span className="me-2 light-dot">{getLightIcons(plant.light)}</span>
            <small className="text-muted">{plant.light}</small>
          </div>
          <div className="d-flex align-items-center">
            <span className="me-2">Water</span>
            <span className="me-2 water-dot">{getWaterIcons(plant.water)}</span>
            <small className="text-muted">{plant.water}</small>
          </div>
        </div>
      </div>
    </div>
  );
}
