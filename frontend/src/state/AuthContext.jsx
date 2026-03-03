import { createContext, useState, useEffect } from "react";
import { login, register ,logOut } from "../api/auth.api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Loading state pehle se hai

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser)); // LocalStorage se user nikalna
    }
    setLoading(false); // Check khatam hone par false
  }, []);

  const handleLogin = async (email, password) => {
    try {
      const response = await login(email, password);
      setUser(response.user); //
      localStorage.setItem("token", response.token); //
      localStorage.setItem("user", JSON.stringify(response.user)); //
      return response;
    } catch (error) {
      console.log(error);
    }
  };

  const handleRegister = async (username, email, password) => {
    try {
      const response = await register(username, email, password);
      setUser(response.user); //
      // Register ke baad bhi persist karne ke liye add kiya:
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));
      return response;
    } catch (error) {
      console.log(error);
    }
  };


  const handleLogOut = async ()=>{
    try {
      const response = await logOut()

    } catch (error) {
      console.log(error)

    }finally {
   
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    
    setUser(null);
  }
  }
  



  return (

    <AuthContext.Provider value={{ user, handleLogin, handleLogOut, handleRegister, loading }}>
      {children}
    </AuthContext.Provider>
  );
};