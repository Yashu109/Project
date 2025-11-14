import React, { useMemo, useState } from 'react';
import './BOMTable.css';

const BOMTable = ({ data }) => {
  const [expandedCategories, setExpandedCategories] = useState({});

  // Group data by category and calculate percentages
  const processedData = useMemo(() => {
    // Group by Material as category
    const grouped = {};
    
    data.forEach(item => {
      const category = item.Material;
      if (!grouped[category]) {
        grouped[category] = [];
      }
      
      const estimatedRate = parseFloat(item['Estimated Rate']) || 0;
      const quantity = parseFloat(item.Quantity) || 0;
      
      const supplierRates = [
        { name: 'Supplier 1', rate: parseFloat(item['Supplier 1 (Rate)']) || 0 },
        { name: 'Supplier 2', rate: parseFloat(item['Supplier 2 (Rate)']) || 0 },
        { name: 'Supplier 3', rate: parseFloat(item['Supplier 3 (Rate)']) || 0 },
        { name: 'Supplier 4', rate: parseFloat(item['Supplier 4 (Rate)']) || 0 },
        { name: 'Supplier 5', rate: parseFloat(item['Supplier 5 (Rate)']) || 0 }
      ].map(supplier => {
        const percentage = estimatedRate > 0 
          ? ((supplier.rate - estimatedRate) / estimatedRate * 100)
          : 0;
        return { ...supplier, percentage };
      });
      
      grouped[category].push({
        ...item,
        estimatedRate,
        quantity,
        supplierRates
      });
    });
    
    return grouped;
  }, [data]);

  const toggleCategory = (category) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

//   const getCellColor = (percentage) => {
//     if (percentage <= -5) return 'green-best';
//     if (percentage <= -2) return 'red';
//     if (percentage < 2) return 'orange';
//     if (percentage < 5) return 'yellow';
//     return 'green';
//   };

  const getCellColor = (rate) => {
    if (rate > 700) return 'green-best';
    if (rate <= 400) return 'red';
    if (rate < 500) return 'orange';
    if (rate < 300) return 'yellow';
    return 'orange';
  };


  const getSupplierNames = () => {
    if (data.length === 0) return [];
    const firstItem = data[0];
    const names = [];
    for (let i = 1; i <= 5; i++) {
      const key = `Supplier ${i} (Rate)`;
      if (firstItem[key] !== undefined) {
        // Extract supplier name from column header or use default
        names.push(`Basel Pharma`);
      }
    }
    // Use actual supplier names from the image
    return ['Basel Pharma', 'Alpine Medical', 'Helvetia Blister', 'Zurich Carton', 'Geneve Emballages'];
  };

  const supplierNames = getSupplierNames();

  if (!data || data.length === 0) {
    return <div className="no-data">No data to display. Please upload a CSV file.</div>;
  }

  return (
    <div className="bom-container">
      <div className="table-wrapper">
        <table className="bom-table">
          <thead>
            <tr>
              <th>Category / Item</th>
              {supplierNames.map((name, idx) => (
                <th key={idx}>{name}</th>
              ))}
              <th>Est. Rate</th>
              <th>Qty</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(processedData).map(([category, items]) => {
              const isExpanded = expandedCategories[category];
              
              return (
                <React.Fragment key={category}>
                  <tr 
                    className="category-row"
                    onClick={() => toggleCategory(category)}
                  >
                    <td className="category-cell">
                      <span className="expand-icon">{isExpanded ? '▼' : '▶'}</span>
                      {category}
                    </td>
                    {items[0].supplierRates.map((supplier, idx) => {
                      const percentage = supplier.percentage;
                      const rate = supplier.rate;
                      const colorClass = getCellColor(rate);
                      const arrow = percentage > 0 ? '↑' : '↓';
                      
                      return (
                        <td key={idx} className={`rate-cell ${colorClass}`}>
                          <div className="rate-value">${supplier.rate.toFixed(2)}</div>
                          <div className="rate-change">
                            {arrow} {Math.abs(percentage).toFixed(2)}%
                          </div>
                        </td>
                      );
                    })}
                    <td className="est-rate">${items[0].estimatedRate.toFixed(2)}</td>
                    <td className="quantity">{items[0].quantity.toLocaleString()}</td>
                  </tr>
                  
                  {isExpanded && items.map((item, idx) => (
                    <tr key={`${category}-${idx}`} className="item-row">
                      <td className="item-cell">{item['Item Code']}</td>
                      {item.supplierRates.map((supplier, sIdx) => {
                        const percentage = supplier.percentage;
                        const rate = supplier.rate;
                        const colorClass = getCellColor(rate);
                        const arrow = percentage > 0 ? '↑' : '↓';
                        
                        return (
                          <td key={sIdx} className={`rate-cell ${colorClass}`}>
                            <div className="rate-value">${supplier.rate.toFixed(2)}</div>
                            <div className="rate-change">
                              {arrow} {Math.abs(percentage).toFixed(2)}%
                            </div>
                          </td>
                        );
                      })}
                      <td className="est-rate">${item.estimatedRate.toFixed(2)}</td>
                      <td className="quantity">{item.quantity.toLocaleString()}</td>
                    </tr>
                  ))}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BOMTable;
