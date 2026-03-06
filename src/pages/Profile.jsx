import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Profile.css";

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <h1 className="profile-title">Your Profile</h1>
        
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {user.name?.[0].toUpperCase() || "U"}
            </div>
            <div className="profile-info">
              <h2>{user.name}</h2>
              <p>{user.email}</p>
            </div>
          </div>

          <div className="profile-settings">
            <h3>Account Settings</h3>
            <ul className="settings-list">
              <li className="settings-item">
                <span>Profile Information</span>
                <button className="edit-btn">Edit</button>
              </li>
              <li className="settings-item">
                <span>Email Address</span>
                <button className="edit-btn">Edit</button>
              </li>
              <li className="settings-item">
                <span>Password</span>
                <button className="edit-btn">Change</button>
              </li>
            </ul>
          </div>

          <button className="profile-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
