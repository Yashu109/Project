import React from 'react';
import './CSVUploader.css';

const CSVUploader = ({ onDataLoaded }) => {
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target.result;
        const parsedData = parseCSV(text);
        onDataLoaded(parsedData);
      };
      reader.readAsText(file);
    }
  };

  const parseCSV = (text) => {
    const lines = text.split('\n').filter(line => line.trim());
    const headers = lines[0].split(',').map(h => h.trim());
    
    const data = [];
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      const row = {};
      headers.forEach((header, index) => {
        row[header] = values[index] || '';
      });
      data.push(row);
    }
    
    return data;
  };

  const loadSampleData = () => {
    fetch('/sample-bom.csv')
      .then(response => response.text())
      .then(text => {
        const parsedData = parseCSV(text);
        onDataLoaded(parsedData);
      })
      .catch(error => {
        console.error('Error loading sample data:', error);
        alert('Error loading sample data. Please upload a CSV file.');
      });
  };

  return (
    <div className="csv-uploader">
      <div className="upload-section">
        <label htmlFor="csv-file" className="upload-label">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Upload CSV File
        </label>
        <input
          id="csv-file"
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
          className="file-input"
        />
      </div>
      <div className="divider">
        <span>OR</span>
      </div>
      <button onClick={loadSampleData} className="sample-btn">
        Load Sample Data
      </button>
    </div>
  );
};

export default CSVUploader;
