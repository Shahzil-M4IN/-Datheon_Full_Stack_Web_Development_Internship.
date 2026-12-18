import { useState, useEffect } from 'react';
import DeviceCard from '../Components/DeviceCard';
import DeviceData from '../Data/Devices.json';

function Store() {
  const [devices, setDevices] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRange, setSelectedRange] = useState('All');

  useEffect(() => {
    setDevices(DeviceData);
  }, []);

  const category = ['All', ...new Set(devices.map(device => device.category))];

  const filteredDevices = devices.filter(device => {
    const matchesSearch = device.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || device.category === selectedCategory;
    const matchesRange = selectedRange === 'All' || device.price <= parseInt(selectedRange);
    return matchesSearch && matchesCategory && matchesRange;
  });

  return (
    <div style={{ padding: '0 2rem'}}>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Device Store</h1>
      <div style={{
        display: 'flex',
        gap: '1rem',
        marginBottom: '2rem',
        flexWrap: 'wrap'
      }}>
        <input
          type="text"
          placeholder="Search by game title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '0.5rem',
            width: '300px',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
        />
        
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: '0.5rem',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
        >
          {category.map(category => (
            <option key={category} value={category}>{category}</option>
            
          ))}
        </select>
          
        <select
          value={selectedRange}
          onChange={(e) => setSelectedRange(e.target.value)}
          style={{
            padding: '0.5rem',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
        >
          <option value="All">All Prices</option>
          <option value="50000">Under PKR 50,000</option>
          <option value="100000">Under PKR 100,000</option>
          <option value="200000">Under PKR 200,000</option>
          <option value="500000">Under PKR 500,000</option>
        </select>

        <button
          onClick={() => {
            setSearchTerm('');
            setSelectedCategory('All');
            setSelectedRange('All');
          }}
        >
          Clear Filters
        </button>
      </div>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1.5rem',
        justifyContent: 'flex-start'
      }}>
        {filteredDevices.length > 0 ? (
          filteredDevices.map(device => (
            <DeviceCard key={device.id} device={device} />
          ))
        ) : (
          <p>No devices found. Try different search or filter.</p>
        )}
      </div>
    </div>
  );
}

export default Store;