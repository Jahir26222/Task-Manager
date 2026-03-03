import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../ui/components/pages/Login";
import Register from "../ui/components/pages/Register";
import Dashboard from "../ui/components/pages/Dashboard";
import ProtectedRoute from "../ui/components/ProtectedRoute";
import { Navigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";

const AppRoutes = () => {

    
    const { user, loading } = useAuth();

    if (loading) return <div>Loading...</div>;
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;