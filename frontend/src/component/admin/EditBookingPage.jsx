import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ApiService from '../../service/ApiService';
import './EditBookingPage.css';

const EditBookingPage = () => {

    const navigate = useNavigate();
    const { bookingCode } = useParams();

    const [bookingDetails, setBookingDetails] = useState(null);
    const [error, setError] = useState(null);
    const [success, setSuccessMessage] = useState(null);

    useEffect(() => {
        const fetchBookingDetails = async () => {
            try {
                const response = await ApiService.getBookingByConfirmationCode(bookingCode);
                setBookingDetails(response.booking);
            } catch (error) {
                setError(error.message);
            }
        };

        fetchBookingDetails();
    }, [bookingCode]);


    const acheiveBooking = async (bookingId) => {

        if (!window.confirm('Are you sure you want to Archive this booking?')) {
            return;
        }

        try {
            const response = await ApiService.cancelBooking(bookingId);

            if (response.statusCode === 200) {
                setSuccessMessage("Booking successfully archived");

                setTimeout(() => {
                    navigate('/admin/manage-bookings');
                }, 2000);
            }

        } catch (error) {

            setError(error.response?.data?.message || error.message);

            setTimeout(() => setError(''), 4000);
        }
    };


    return (

        <div className="booking-admin-page">

            <div className="booking-admin-card">

                <h2 className="page-title">Booking Details</h2>

                {error && <p className="error-message">{error}</p>}
                {success && <p className="success-message">{success}</p>}

                {bookingDetails && (

                    <>
                        {/* ROOM IMAGE */}

                        <div className="room-image-container">
                            <img
                                src={`http://localhost:4040/uploads/${bookingDetails.room.roomPhotoUrl}`}
                                alt="Room"
                            />
                        </div>


                        {/* BOOKING INFO */}

                        <div className="booking-section">

                            <h3>Booking Information</h3>

                            <p><strong>Confirmation Code:</strong> {bookingDetails.bookingConfirmationCode}</p>
                            <p><strong>Check-in Date:</strong> {bookingDetails.checkInDate}</p>
                            <p><strong>Check-out Date:</strong> {bookingDetails.checkOutDate}</p>
                            <p><strong>Adults:</strong> {bookingDetails.numOfAdults}</p>
                            <p><strong>Children:</strong> {bookingDetails.numOfChildren}</p>
                            <p><strong>Guest Email:</strong> {bookingDetails.guestEmail}</p>

                        </div>


                        {/* GUEST INFO */}

                        <div className="booking-section">

                            <h3>Guest Details</h3>

                            <p><strong>Name:</strong> {bookingDetails.user.name}</p>
                            <p><strong>Email:</strong> {bookingDetails.user.email}</p>
                            <p><strong>Phone:</strong> {bookingDetails.user.phoneNumber}</p>

                        </div>


                        {/* ROOM INFO */}

                        <div className="booking-section">

                            <h3>Room Details</h3>

                            <p><strong>Room Type:</strong> {bookingDetails.room.roomType}</p>
                            <p><strong>Room Price:</strong> ${bookingDetails.room.roomPrice}</p>
                            <p><strong>Description:</strong> {bookingDetails.room.roomDescription}</p>

                        </div>


                        <div className="booking-button-container">

                            <button
                                className="archive-booking-btn"
                                onClick={() => acheiveBooking(bookingDetails.id)}
                            >
                                Archive Booking
                            </button>

                        </div>

                    </>

                )}

            </div>

        </div>

    );
};

export default EditBookingPage;