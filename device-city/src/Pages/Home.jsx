import { Link } from 'react-router-dom';
import devices from '../Data/Devices.json';
import { assetUrl } from '../utils/assetUrl';

const newDevice = devices.find(device => device.title === 'TOZO A1');

function Home() {
    return (
        <div style={{ position: 'relative', textAlign: 'center', padding: '0 1rem 3rem' }}>
            <img src={assetUrl('/images/Home Background.jpg')} alt="" className="background_img" />
            <h1>Welcome to Device City!</h1>
            <p style={{ fontSize: '1.2rem', marginTop: '1rem' }}>Your hub for all your device needs!</p>
            <Link to="/store">
                <button style={{ padding: '1rem', fontSize: '1rem', marginTop: '2rem' }}>
                    Start Shopping →
                </button>
            </Link>

            <section style={{ maxWidth: '760px', margin: '3rem auto 0', textAlign: 'center' }}>
                <h2 style={{ color: '#2c3e50', marginBottom: '1rem' }}>What's? New</h2>
                <article style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '1.5rem',
                    background: 'white',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    opacity: '0.9'
                }}>
                    <img
                        src={assetUrl(newDevice.image)}
                        alt={newDevice.title}
                        style={{ flex: '1 1 220px', minWidth: 0, maxHeight: '300px', objectFit: 'contain' }}
                    />
                    <div style={{ flex: '2 1 260px' }}>
                        <h3 style={{ fontSize: '1.5rem' }}>{newDevice.title}</h3>
                        <p style={{ margin: '0.5rem 0 1rem', lineHeight: 1.6 }}>{newDevice.description}</p>
                        <ul style={{ listStylePosition: 'inside', lineHeight: 1.7 }}>
                            {Object.entries(newDevice.specifications).map(([name, value]) => (
                                <li key={name}>
                                    <strong>{name === 'WaterResistance' ? 'Water resistance' : name}:</strong> {value}
                                </li>
                            ))}
                        </ul>
                        <p style={{ fontSize: '1.3rem', fontWeight: 'bold', margin: '1rem 0' }}>
                            PKR {newDevice.price.toLocaleString('en-PK')}
                        </p>
                        <Link to={`/device/${newDevice.id}`}>
                            <button>View details</button>
                        </Link>
                    </div>
                </article>
            </section>
        </div>
    );
}

export default Home;
