import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../Contexts/CartContext';
import DeviceData from '../Data/Devices.json';
import { assetUrl } from '../utils/assetUrl';

function DeviceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [device, setDevice] = useState(null);

  useEffect(() => {
    const foundDevice = DeviceData.find(d => d.id === parseInt(id));
    setDevice(foundDevice);
  }, [id]);

  if (!device) {
    return <div style={{ padding: '2rem' }}>Loading...</div>;
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '1rem' }}>
        ← Back
      </button>
      <div style={{display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <img src={assetUrl(device.image)} alt={device.title} style={{ width: '300px', borderRadius: '8px' }} />
        <div>
          <h1>{device.title}</h1>
          <p><strong>Category:</strong> {device.category}</p>
          <p><strong>Price:</strong> PKR {device.price}</p>
          <p><strong>Description:</strong> {device.description}</p>
          <p><strong>Manufacturer:</strong> {device.manufacturer}</p>
          <div style={{
            backgroundColor: '#f8f9fa',
            padding: '1rem',
            borderRadius: '8px',
            margin: '1rem 0',
            border: '1px solid #ddd'
          }}>
            <h3 style={{ marginTop: 0, color: '#2c3e50' }}> System Specifications</h3>
            {Object.entries(device.specifications).map(([key, value]) => (
              <p key={key}><strong>{key}:</strong> {value}</p>
            ))}
          </div>
          <button 
            onClick={() => {
              if (addToCart(device)) {
                alert('Added to cart!');
              }
            }}
            style={{
              padding: '0.75rem 1.5rem',
              fontSize: '1rem',
              marginTop: '1rem'
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeviceDetails;
