import { Link } from 'react-router-dom';
import { useCart } from '../Contexts/CartContext';
import { assetUrl } from '../utils/assetUrl';

function DeviceCard({ device }) {
  const { addToCart } = useCart();

  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '1rem',
      textAlign: 'center',
      width: '250px'
    }}>
      <img src={assetUrl(device.image)} alt={device.title} style={{ width: '100%', borderRadius: '4px' }} />
      <h3>{device.title}</h3>
      <p>Category: {device.category}</p>
      <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>PKR {device.price}</p>
      <Link to={`/device/${device.id}`}>
        <button style={{ marginRight: '0.5rem' }}>View Details</button>
      </Link>
      <button onClick={() => {
        if (addToCart(device)){
          alert('Added to cart!');
        }
      }}>Add to Cart</button>
    </div>
  );
}

export default DeviceCard;
