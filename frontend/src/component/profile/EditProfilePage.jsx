import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "../../service/ApiService";
import "./EditProfilePage.css";

const EditProfilePage = () => {

  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {

    const fetchUserProfile = async () => {
      try {
        const response = await ApiService.getUserProfile();
        setUser(response.user);
      } catch (error) {
        setError(error.response?.data?.message || error.message);
      }
    };

    fetchUserProfile();

  }, []);


  const handleDeleteProfile = async () => {

    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete your account?"
    );

    if (!confirmDelete) return;

    try {

      await ApiService.deleteUser(user.id);

      ApiService.logout();

      navigate("/signup");

    } catch (error) {

      setError(error.response?.data?.message || error.message);

    }

  };


  return (

    <div className="edit-profile-container">

      <div className="edit-profile-card">

        <h2>Edit Profile</h2>

        {error && <p className="profile-error">{error}</p>}

        {user && (

          <div className="profile-info">

            <div className="profile-row">
              <span>Name</span>
              <p>{user.name}</p>
            </div>

            <div className="profile-row">
              <span>Email</span>
              <p>{user.email}</p>
            </div>

            <div className="profile-row">
              <span>Phone Number</span>
              <p>{user.phoneNumber}</p>
            </div>

          </div>

        )}

        <div className="profile-actions">

          <button
            className="back-profile-btn"
            onClick={() => navigate("/profile")}
          >
            Back
          </button>

          <button
            className="delete-profile-btn"
            onClick={handleDeleteProfile}
          >
            Delete Account
          </button>

        </div>

      </div>

    </div>

  );
};

export default EditProfilePage;