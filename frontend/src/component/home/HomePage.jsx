import React, { useState } from "react";
import RoomResult from "../common/RoomResult";
import RoomSearch from "../common/RoomSearch";
import './HomePage.css'



const HomePage = () => {

    const [roomSearchResults, setRoomSearchResults] = useState([]);

    // Function to handle search results
    const handleSearchResult = (results) => {
        setRoomSearchResults(results);
    };

    return (
        <div className="home">

            {/* ===== HERO BANNER ===== */}
            <section>
                <header className="header-banner">
                    <img src="/assets/images/hotel.webp" alt="DigitronStay Hotel" className="header-image" />
                    <div className="overlay"></div>
                    <div className="overlay-content">
                        <h1>
                            Welcome to <span className="highlight-text">DigitronStay Hotel</span>
                        </h1>
                        <p className="hero-subtitle">
                            Experience luxury, comfort and premium hospitality
                        </p>
                    </div>
                </header>
            </section>

            {/* ===== SEARCH SECTION ===== */}
            <section className="search-section">
                <div className="search-heading">
                    <h2>Book Your Perfect Stay</h2>
                    <p>Select your check-in and check-out dates to find available rooms</p>
                </div>

                <div className="search-box-wrapper">
                    <RoomSearch handleSearchResult={handleSearchResult} />
                </div>
            </section>

            {/* ===== SEARCH RESULTS ===== */}
            <RoomResult roomSearchResults={roomSearchResults} />

            <div className="view-all-wrapper">
                <a className="view-rooms-home" href="/rooms">View All Rooms</a>
            </div>

            {/* ===== SERVICES SECTION ===== */}
            <h2 className="home-services">
                Services at <span className="highlight-text">DigitronStay Hotel</span>
            </h2>

            <section className="service-section">

                <div className="service-card">
                    <img src="/assets/images/ac.png" alt="Air Conditioning" />
                    <div className="service-details">
                        <h3>Air Conditioning</h3>
                        <p>Stay cool and comfortable with individually controlled in-room air conditioning.</p>
                    </div>
                </div>

                <div className="service-card">
                    <img src="/assets/images/mini-bar.png" alt="Mini Bar" />
                    <div className="service-details">
                        <h3>Mini Bar</h3>
                        <p>Enjoy beverages and snacks conveniently stocked in your room.</p>
                    </div>
                </div>

                <div className="service-card">
                    <img src="/assets/images/parking.png" alt="Parking" />
                    <div className="service-details">
                        <h3>Parking</h3>
                        <p>On-site secure parking available for all guests.</p>
                    </div>
                </div>

                <div className="service-card">
                    <img src="/assets/images/wifi.png" alt="WiFi" />
                    <div className="service-details">
                        <h3>High-Speed WiFi</h3>
                        <p>Complimentary high-speed internet access in rooms and public areas.</p>
                    </div>
                </div>

            </section>

        </div>
    );
}

export default HomePage;
