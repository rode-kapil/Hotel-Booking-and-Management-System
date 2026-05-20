import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ApiService from "../../service/ApiService";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./RoomDetailsPage.css";

const RoomDetailsPage = () => {

  const navigate = useNavigate();
  const { roomId } = useParams();

  const [roomDetails, setRoomDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);

  const [numAdults, setNumAdults] = useState(1);
  const [numChildren, setNumChildren] = useState(0);

  const [totalPrice, setTotalPrice] = useState(0);
  const [totalGuests, setTotalGuests] = useState(1);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [userId, setUserId] = useState("");

  const [showMessage, setShowMessage] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");



  useEffect(() => {

    const fetchData = async () => {

      try {

        setIsLoading(true);

        const response = await ApiService.getRoomById(roomId);
        setRoomDetails(response.room);

        const userProfile = await ApiService.getUserProfile();
        setUserId(userProfile.user.id);

      } catch (error) {

        setError(error.response?.data?.message || error.message);

      } finally {

        setIsLoading(false);

      }

    };

    fetchData();

  }, [roomId]);



  const handleConfirmBooking = () => {

    if (!checkInDate || !checkOutDate) {

      setErrorMessage("Please select check-in and check-out dates.");
      setTimeout(() => setErrorMessage(""), 5000);
      return;

    }

    if (numAdults < 1 || numChildren < 0) {

      setErrorMessage("Please enter valid guest numbers.");
      setTimeout(() => setErrorMessage(""), 5000);
      return;

    }

    const oneDay = 24 * 60 * 60 * 1000;

    const startDate = new Date(checkInDate);
    const endDate = new Date(checkOutDate);

    const totalDays = Math.ceil((endDate - startDate) / oneDay);

    if (totalDays <= 0) {

      setErrorMessage("Check-out date must be after check-in date.");
      setTimeout(() => setErrorMessage(""), 5000);
      return;

    }

    const guests = numAdults + numChildren;
    const price = roomDetails.roomPrice * totalDays;

    setTotalGuests(guests);
    setTotalPrice(price);

  };



  const acceptBooking = async () => {

    try {

      const startDate = new Date(checkInDate);
      const endDate = new Date(checkOutDate);

      const formattedCheckInDate =
        new Date(startDate.getTime() - startDate.getTimezoneOffset() * 60000)
          .toISOString()
          .split("T")[0];

      const formattedCheckOutDate =
        new Date(endDate.getTime() - endDate.getTimezoneOffset() * 60000)
          .toISOString()
          .split("T")[0];

      const booking = {

        checkInDate: formattedCheckInDate,
        checkOutDate: formattedCheckOutDate,
        numOfAdults: numAdults,
        numOfChildren: numChildren

      };

      const response = await ApiService.bookRoom(roomId, userId, booking);

      if (response.statusCode === 200) {

        setConfirmationCode(response.bookingConfirmationCode);
        setShowMessage(true);

        setTimeout(() => {

          setShowMessage(false);
          navigate("/rooms");

        }, 8000);

      }

    } catch (error) {

      setErrorMessage(error.response?.data?.message || error.message);
      setTimeout(() => setErrorMessage(""), 5000);

    }

  };



  if (isLoading) {
    return <p className="room-detail-loading">Loading room details...</p>;
  }

  if (error) {
    return <p className="room-detail-loading">{error}</p>;
  }

  if (!roomDetails) {
    return <p className="room-detail-loading">Room not found.</p>;
  }



  const { roomType, roomPrice, roomPhotoUrl, description, bookings } =
    roomDetails;



  return (

    <div className="room-details-container">

      {showMessage && (
        <div className="booking-success">
          Booking Successful 🎉 <br />
          Confirmation Code: <strong>{confirmationCode}</strong>
        </div>
      )}

      {errorMessage && <div className="booking-error">{errorMessage}</div>}



      <div className="room-details-card">

        {/* IMAGE */}
        <div className="room-image-section">

          <img
            src={`http://localhost:4040/uploads/${roomPhotoUrl}`}
            alt={roomType}
          />

        </div>



        {/* DETAILS */}

        <div className="room-info-section">

          <h2>{roomType}</h2>

          <p className="room-price">₹{roomPrice} / night</p>

          <p className="room-description">{description}</p>



          <div className="booking-buttons">

            <button
              className="book-now-btn"
              onClick={() => setShowDatePicker(true)}
            >
              Book Now
            </button>

            <button
              className="back-btn"
              onClick={() => navigate("/rooms")}
            >
              Back
            </button>

          </div>



          {showDatePicker && (

            <div className="booking-form">

              <div className="date-picker-row">

                <DatePicker
                  className="date-input"
                  selected={checkInDate}
                  onChange={(date) => setCheckInDate(date)}
                  selectsStart
                  startDate={checkInDate}
                  endDate={checkOutDate}
                  placeholderText="Check-in Date"
                  dateFormat="dd/MM/yyyy"
                />

                <DatePicker
                  className="date-input"
                  selected={checkOutDate}
                  onChange={(date) => setCheckOutDate(date)}
                  selectsEnd
                  startDate={checkInDate}
                  endDate={checkOutDate}
                  minDate={checkInDate}
                  placeholderText="Check-out Date"
                  dateFormat="dd/MM/yyyy"
                />

              </div>



              <div className="guest-row">

                <div className="guest-field">

                  <label>Adults</label>

                  <input
                    type="number"
                    min="1"
                    value={numAdults}
                    onChange={(e) => setNumAdults(Number(e.target.value))}
                  />

                </div>



                <div className="guest-field">

                  <label>Children</label>

                  <input
                    type="number"
                    min="0"
                    value={numChildren}
                    onChange={(e) => setNumChildren(Number(e.target.value))}
                  />

                </div>

              </div>



              <button
                className="confirm-booking-btn"
                onClick={handleConfirmBooking}
              >
                Confirm Booking
              </button>

            </div>

          )}



          {totalPrice > 0 && (

            <div className="price-summary">

              <p>Total Guests: {totalGuests}</p>

              <p>
                Total Price: <strong>₹{totalPrice}</strong>
              </p>

              <button
                className="accept-booking-btn"
                onClick={acceptBooking}
              >
                Accept Booking
              </button>

            </div>

          )}

        </div>

      </div>



      {bookings && bookings.length > 0 && (

        <div className="existing-bookings">

          <h3>Existing Bookings</h3>

          <ul>

            {bookings.map((booking, index) => (

              <li key={booking.id}>
                Booking {index + 1}: {booking.checkInDate} →{" "}
                {booking.checkOutDate}
              </li>

            ))}

          </ul>

        </div>

      )}

    </div>

  );

};

export default RoomDetailsPage;