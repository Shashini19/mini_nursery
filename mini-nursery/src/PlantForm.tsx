import './PlantForm.css';

export default function PlantForm() {
  return (
    <div className="card plant-form">
      <div className="card-body">
        <h5 className="card-title mb-3">Add New Plant (UI-only)</h5>

        <form>
          <div className="row g-2">
            <div className="col-md-6">
              <input type="text" className="form-control form-control-sm" placeholder="Plant name" disabled />
            </div>
            <div className="col-md-6">
              <input type="text" className="form-control form-control-sm" placeholder="Scientific name" disabled />
            </div>
          </div>

          <div className="row g-2 mt-2">
            <div className="col-md-4">
              <select className="form-select form-select-sm" disabled>
                <option>Difficulty</option>
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
            <div className="col-md-4">
              <select className="form-select form-select-sm" disabled>
                <option>Light</option>
                <option>Low</option>
                <option>Medium</option>
                <option>Bright</option>
              </select>
            </div>
            <div className="col-md-4">
              <select className="form-select form-select-sm" disabled>
                <option>Water</option>
                <option>Low</option>
                <option>Moderate</option>
                <option>Frequent</option>
              </select>
            </div>
          </div>

          <div className="mt-2">
            <select className="form-select form-select-sm" disabled>
              <option>Common</option>
              <option>Uncommon</option>
              <option>Rare</option>
            </select>
          </div>

          <div className="mt-2">
            <textarea className="form-control form-control-sm" rows={2} placeholder="Short description" disabled></textarea>
          </div>

          <div className="mt-2 d-flex gap-2">
            <button className="btn btn-primary btn-sm" disabled>Add Plant</button>
            <button className="btn btn-secondary btn-sm" disabled>Clear</button>
          </div>
        </form>
      </div>
    </div>
  );
}
