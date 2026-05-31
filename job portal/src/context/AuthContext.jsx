import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null means not logged in
  const [registeredUsers, setRegisteredUsers] = useState([]); // Stores mock registered users
  
  const signup = (name, email, password, role, dob) => {
    if (registeredUsers.find(u => u.email === email)) {
      return { success: false, error: "User already exists with this email." };
    }
    const newUser = { name, email, password, role, dob };
    setRegisteredUsers([...registeredUsers, newUser]);
    setUser(newUser); // Auto login after signup
    return { success: true };
  };

  const login = (email, password, role) => {
    const existingUser = registeredUsers.find(
      u => u.email === email && u.password === password && u.role === role
    );

    if (existingUser) {
      setUser(existingUser);
      return { success: true };
    } else {
      return { success: false, error: "Invalid credentials or account does not exist." };
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
