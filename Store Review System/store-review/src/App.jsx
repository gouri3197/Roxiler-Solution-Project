
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import React from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import { PrivateRoute, RenderNavBar } from "./Component/Navigationbar.jsx";

import Home from "./Component/Home";
import LoginForm from "./Component/Login";
import RegisterForm from "./Component/Register";

// Store-related components
import StoreList from "./Component/StoreList.jsx";
import SubmitRatingForm from "./Component/SubmitReview.jsx";
import EditStoreRatingForm from "./Component/EditStoreRatingForm.jsx";

// Dashboards
import AdminDashboard from "./Component/AdminDashboard.jsx";
import OwnerDashboard from "./Component/OwnerDashboard.jsx";
import UserDashboard from "./Component/UserDashboard.jsx";

export function App() {
  return (
    <BrowserRouter>
      <RenderNavBar />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />

        {/* Protected routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/home" element={<Home />} />

          {/* Normal User routes */}
          <Route path="/stores" element={<StoreList />} />
          <Route path="/stores/:id/rate" element={<SubmitRatingForm />} />
          <Route path="/stores/:id/edit-rating" element={<EditStoreRatingForm />} />

          {/* Role-specific dashboards */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/owner/dashboard" element={<OwnerDashboard />} />
          <Route path="/user/home" element={<UserDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
