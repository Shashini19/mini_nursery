import type { Plant } from './types';
import './PlantList.css';

interface PlantListProps {
  plants: Plant[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export default function PlantList({ plants, selectedId, onSelect }: PlantListProps) {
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

  return (
    <div className="plant-list">
      <ul className="list-group">
        {plants.map((plant) => (
          <li
            key={plant.id}
            className={`list-group-item ${selectedId === plant.id ? 'active' : ''}`}
            onClick={() => onSelect(plant.id)}
          >
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <strong>{plant.name}</strong>
                {plant.scientific && (
                  <div>
                    <small className="text-muted"><em>{plant.scientific}</em></small>
                  </div>
                )}
              </div>

              <div className="text-end">
                <div>
                  <span className={`badge bg-${getDifficultyColor(plant.difficulty)} me-1`}>{plant.difficulty}</span>
                  {plant.rarity && (
                    <span className={`badge bg-${getRarityColor(plant.rarity)}`}>{plant.rarity}</span>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
