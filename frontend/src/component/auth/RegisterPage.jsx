import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "../../service/ApiService";
import "./LoginPage.css";

function RegisterPage() {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name || !email || !phoneNumber || !password) {
            setError("Please fill in all fields.");
            setTimeout(() => setError(""), 5000);
            return;
        }

        try {

            const response = await ApiService.registerUser({
                name,
                email,
                phoneNumber,
                password
            });

            if (response.statusCode === 200) {
                navigate("/login");
            }

        } catch (error) {
            setError(error.response?.data?.message || error.message);
            setTimeout(() => setError(""), 5000);
        }
    };

    return (
        <div className="auth-page">

            <div className="login-card">

                <h2 className="login-title">Create Account</h2>
                <p className="login-subtitle">
                    Register to use DigitronStay
                </p>

                {error && <p className="error-message">{error}</p>}

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>Phone Number</label>
                        <input
                            type="text"
                            placeholder="Enter phone number"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Create password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="login-btn">
                        Register
                    </button>

                </form>

                <p className="register-link">
                    Already have an account? <a href="/login">Login</a>
                </p>

            </div>

        </div>
    );
}

export default RegisterPage;