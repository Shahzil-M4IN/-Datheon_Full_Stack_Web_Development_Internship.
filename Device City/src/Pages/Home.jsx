import {Link} from 'react-router-dom';

function Home() {
    return (
        <div style={{
            position: 'relative',
            textAlign: 'center'
        }}>
            <img src="./images/Home Background.jpg" alt="Home Background" className="background_img" />
            <h1>Welcome to Device City!</h1>
            <p style={{ fontSize: '1.2rem', marginTop: '1rem' }}>Your hub for all your device needs!</p>
            <Link to="/store">
                <button style={{
                    backgroundColor: '#3498db',
                    color: 'white',
                    border: 'none',
                    padding: '1rem 1rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    marginTop: '2rem'
                }}>
                    Start Shopping →
                </button>
            </Link>
        </div>
    );
}

export default Home;