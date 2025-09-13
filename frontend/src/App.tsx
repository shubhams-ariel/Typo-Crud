import React, { type JSX } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Todos from "./pages/Todos";
import AdminDashboard from "./pages/AdminDashboard";
import RenderList from "./pages/RenderList";
//import InactivityHandler from "./components/InactivityHandler";

import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";
import PublicLayout from "./layouts/PublicLayout";
import PrivateLayout from "./layouts/PrivateLayout";
import ProfileUpload from "./components/ProfileUpload"

const App: React.FC = () => {
  return (
    <BrowserRouter>
      {/* <InactivityHandler> */}
        <ToastContainer position="top-right" autoClose={2000} />
        <Routes>
          <Route
  path="/profile-upload"
  element={
    <ProtectedRoute>
      <PrivateLayout>
        <ProfileUpload />
      </PrivateLayout>
    </ProtectedRoute>
  }/>
         
          <Route
            path="/"
            element={
              <PublicLayout>
                <Signup />
              </PublicLayout>
            }
          />
          <Route
            path="/login"
            element={
              <PublicLayout>
                <Login />
              </PublicLayout>
            }
          />

  
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <PrivateLayout>
                  <Dashboard />
                </PrivateLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/todos"
            element={
              <ProtectedRoute>
                <PrivateLayout>
                  <Todos />
                </PrivateLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/renderlist"
            element={
              <ProtectedRoute>
                <PrivateLayout>
                  <RenderList />
                </PrivateLayout>
              </ProtectedRoute>
            }
          />

         
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <PrivateLayout>
                  <AdminDashboard />
                </PrivateLayout>
              </AdminRoute>
            }
          />
        </Routes>
      {/* </InactivityHandler> */}
    </BrowserRouter>
  );
};

export default App;
