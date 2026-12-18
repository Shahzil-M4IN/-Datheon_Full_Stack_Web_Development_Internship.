import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const signup = (email, password, name) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    const userExists = users.find(u => u.email === email);
    if (userExists) {
      return { success: false, message: 'User already exists!' };
    }
    
    const newUser = {
      id: Date.now(),
      email,
      password,
      name
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    const loggedInUser = { id: newUser.id, email: newUser.email, name: newUser.name };
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
    
    return { success: true, message: 'Account created successfully!' };
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const loggedInUser = { id: foundUser.id, email: foundUser.email, name: foundUser.name };
      localStorage.setItem('user', JSON.stringify(loggedInUser));
      setUser(loggedInUser);
      return { success: true, message: 'Login successful!' };
    }
    
    return { success: false, message: 'Invalid email or password!' };
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}