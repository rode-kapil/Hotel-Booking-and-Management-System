import React, { useState } from "react";
import ApiService from "../../service/ApiService";
import "./FindBookingPage.css";

const FindBookingPage = () => {

    const [confirmationCode, setConfirmationCode] = useState("");
    const [bookingDetails, setBookingDetails] = useState(null);
    const [error, setError] = useState(null);

    const handleSearch = async () => {

        if (!confirmationCode.trim()) {
            setError("Please enter a booking confirmation code");
            setTimeout(() => setError(""), 5000);
            return;
        }

        try {

            const response =
                await ApiService.getBookingByConfirmationCode(
                    confirmationCode
                );

            setBookingDetails(response.booking);
            setError(null);

        } catch (error) {

            setError(error.response?.data?.message || error.message);
            setTimeout(() => setError(""), 5000);

        }
    };

    return (

        <div className="find-booking-page">

            <div className="booking-card">

                <h2 className="booking-title">Find Your Booking</h2>

                <p className="booking-subtitle">
                    Enter your confirmation code to view booking details
                </p>

                <div className="search-container">

                    <input
                        type="text"
                        placeholder="Enter confirmation code"
                        value={confirmationCode}
                        onChange={(e) =>
                            setConfirmationCode(e.target.value)
                        }
                    />

                    <button onClick={handleSearch}>
                        Find Booking
                    </button>

                </div>

                {error && (
                    <p className="error-message">{error}</p>
                )}

            </div>


            {bookingDetails && (

                <div className="booking-details-card">

                    <h3>Booking Information</h3>

                    <div className="booking-info-grid">

                        <div>

                            <p>
                                <strong>Confirmation Code:</strong>{" "}
                                {bookingDetails.bookingConfirmationCode}
                            </p>

                            <p>
                                <strong>Check-in Date:</strong>{" "}
                                {bookingDetails.checkInDate}
                            </p>

                            <p>
                                <strong>Check-out Date:</strong>{" "}
                                {bookingDetails.checkOutDate}
                            </p>

                            <p>
                                <strong>Adults:</strong>{" "}
                                {bookingDetails.numOfAdults}
                            </p>

                            <p>
                                <strong>Children:</strong>{" "}
                                {bookingDetails.numOfChildren}
                            </p>

                        </div>


                        <div>

                            <h4>Guest Details</h4>

                            <p>
                                <strong>Name:</strong>{" "}
                                {bookingDetails.user.name}
                            </p>

                            <p>
                                <strong>Email:</strong>{" "}
                                {bookingDetails.user.email}
                            </p>

                            <p>
                                <strong>Phone:</strong>{" "}
                                {bookingDetails.user.phoneNumber}
                            </p>

                        </div>

                    </div>


                    <div className="room-section">

                        <h4>Room Details</h4>

                        <div className="room-details">

                            <img
                                src={`http://localhost:4040/uploads/${bookingDetails.room.roomPhotoUrl}`}
                                alt="Room"
                            />

                            <div>

                                <p>
                                    <strong>Room Type:</strong>{" "}
                                    {bookingDetails.room.roomType}
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
};

export default FindBookingPage;