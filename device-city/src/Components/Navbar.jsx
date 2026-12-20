import {Link} from 'react-router-dom';
import { useAuth } from '../Contexts/AuthContext';
import { useCart } from '../Contexts/CartContext';

function Navbar() {
    const { user, logout } = useAuth();
    const { totalItems } = useCart();

    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '2rem 2rem',
            backgroundColor: '#2c3e50',
            color: 'white',
            marginBottom: '2rem',
            flexWrap: 'wrap'
        }}>
            <h1><Link to="/" style={{ color: 'white' }}>Device City</Link></h1>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <Link to="/store" style={{ color: 'white', backgroundColor: '#bc34e1', padding: '0.3rem 0.8rem', borderRadius: '4px' }}>Store</Link>
                <Link to="/cart" style={{ color: 'white', backgroundColor: '#bc34e1', padding: '0.3rem 0.8rem', borderRadius: '4px' }}>
                        Cart({totalItems}) 
                </Link>
                {user ? (
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <span style={{ color: '#ddd' }}>{user.name}</span>
                        <button
                            onClick={logout}
                            style={{
                                backgroundColor: '#ed2b16',
                                padding: '0.3rem 0.8rem',
                                fontSize: '0.9rem'
                            }}
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <div style={{ display: 'flex', gap: '1.2rem' }}>
                        <Link to="/login" style={{ color: 'white', backgroundColor: '#bc34e1', padding: '0.3rem 0.8rem', borderRadius: '4px' }}>
                            Login
                        </Link>
                        <Link to="/signup" style={{ color: 'white' ,backgroundColor: '#bc34e1', padding: '0.3rem 0.8rem', borderRadius: '4px' }}>
                            Sign Up
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
