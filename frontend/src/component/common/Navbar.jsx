import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import ApiService from '../../service/ApiService';
import './Navbar.css'


function Navbar() {
    const isAuthenticated = ApiService.isAuthenticated();
    const isAdmin = ApiService.isAdmin();
    const isUser = ApiService.isUser();
    const navigate = useNavigate();

    const handleLogout = () => {
        const confirmLogout = window.confirm('Are you sure you want to logout?');
        if (confirmLogout) {
            ApiService.logout();
            navigate('/home');
        }
    };

    const myStyle = {
        backgroundColor: '#cf2b3b'
    };

    return (
        <nav className="navbar navbar-expand-lg custom-navbar fixed-top bg-white">
            <div className="container">

                {/* Logo + Brand */}
                <NavLink className="navbar-brand d-flex align-items-center" to="/home">
                    <img
                        src="/assets/images/DigitronLogo.jpg"
                        alt="Digitron Logo"
                        className="navbar-logo"
                    />
                    <span className="brand-text">DigitronStay</span>
                </NavLink>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarContent">
                    <ul className="navbar-nav ms-auto align-items-lg-center">

                        <li className="nav-item">
                            <NavLink className="nav-link custom-link" to="/home">Home</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link custom-link" to="/rooms">Rooms</NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link custom-link" to="/find-booking">Find Booking</NavLink>
                        </li>

                        {isUser && (
                            <li className="nav-item">
                                <NavLink className="nav-link custom-link" to="/profile">
                                    Profile
                                </NavLink>
                            </li>
                        )}

                        {isAdmin && (
                            <li className="nav-item">
                                <NavLink className="nav-link admin-link" to="/admin">
                                    Admin Panel
                                </NavLink>
                            </li>
                        )}

                        {!isAuthenticated && (
                            <>
                                <li className="nav-item">
                                    <NavLink className="nav-link custom-link" to="/login">
                                        Login
                                    </NavLink>
                                </li>
                                <li className="nav-item ms-2">
                                    <NavLink className="btn register-btn" to="/register">
                                        Register
                                    </NavLink>
                                </li>
                            </>
                        )}

                        {isAuthenticated && (
                            <li className="nav-item ms-3">
                                <button style={myStyle} className="btn logout-btn" onClick={handleLogout}>
                                Logout
                            </button>
                            </li>
                        )}

                </ul>
            </div>
        </div>
        </nav >
    );
}

export default Navbar;