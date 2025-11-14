import { useState } from 'react'
import BOMTable from './components/BOMTable'
import CSVUploader from './components/CSVUploader'
import './App.css'

function App() {
  const [bomData, setBomData] = useState([])

  const handleDataLoaded = (data) => {
    setBomData(data)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>📊 Bill of Materials - Supplier Rate Comparison</h1>
        <p>Upload your CSV file or load sample data to compare supplier rates</p>
      </header>

      <main className="app-main">
        {bomData.length === 0 ? (
          <div className="upload-container">
            <CSVUploader onDataLoaded={handleDataLoaded} />
            <div className="instructions">
              <h3>CSV File Format</h3>
              <p>Your CSV file should contain the following columns:</p>
              <ul>
                <li>Item Code</li>
                <li>Material</li>
                <li>Quantity</li>
                <li>Estimated Rate</li>
                <li>Supplier 1 (Rate)</li>
                <li>Supplier 2 (Rate)</li>
                <li>Supplier 3 (Rate)</li>
                <li>Supplier 4 (Rate)</li>
                <li>Supplier 5 (Rate)</li>
              </ul>
            </div>
          </div>
        ) : (
          <div>
            <div className="toolbar">
              <button 
                onClick={() => setBomData([])} 
                className="reset-btn"
              >
                ← Upload New File
              </button>
            </div>
            <BOMTable data={bomData} />
          </div>
        )}
      </main>
    </div>
  )
}

export default App
