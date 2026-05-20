import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "../../service/ApiService";
import Pagination from "../common/Pagination";
import { FaCalendarAlt, FaUsers } from "react-icons/fa";
import "./ManageBookingsPage.css";

const ManageBookingsPage = () => {
    const [bookings, setBookings] = useState([]);
    const [filteredBookings, setFilteredBookings] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [bookingsPerPage] = useState(6);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await ApiService.getAllBookings();
                const allBookings = response.bookingList;
                setBookings(allBookings);
                setFilteredBookings(allBookings);
            } catch (error) {
                console.error("Error fetching bookings:", error.message);
            }
        };

        fetchBookings();
    }, []);

    useEffect(() => {
        filterBookings(searchTerm);
    }, [searchTerm, bookings]);

    const filterBookings = (term) => {
        if (term === "") {
            setFilteredBookings(bookings);
        } else {
            const filtered = bookings.filter(
                (booking) =>
                    booking.bookingConfirmationCode &&
                    booking.bookingConfirmationCode
                        .toLowerCase()
                        .includes(term.toLowerCase())
            );
            setFilteredBookings(filtered);
        }
        setCurrentPage(1);
    };

    const indexOfLastBooking = currentPage * bookingsPerPage;
    const indexOfFirstBooking = indexOfLastBooking - bookingsPerPage;
    const currentBookings = filteredBookings.slice(
        indexOfFirstBooking,
        indexOfLastBooking
    );

    const handleSearchChange = (e) => {
        const term = e.target.value;
        setSearchTerm(term);

        if (term === "") {
            setFilteredBookings(bookings);
        } else {
            const filtered = bookings.filter((booking) =>
                booking.bookingConfirmationCode &&
                booking.bookingConfirmationCode.toLowerCase().includes(term.toLowerCase())
            );
            setFilteredBookings(filtered);
        }

        setCurrentPage(1);
    };

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <div className="booking-dashboard">

            <div className="booking-header">
                <h2>Booking Management</h2>

                <input
                    type="text"
                    placeholder="Search booking code..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="booking-search"
                />
            </div>

            <div className="booking-table-container">
                <table className="booking-table">

                    <thead>
                        <tr>
                            <th>Booking Code</th>
                            <th>Check In</th>
                            <th>Check Out</th>
                            <th>Guests</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentBookings.map((booking) => (
                            <tr key={booking.id}>
                                <td className="code">{booking.bookingConfirmationCode}</td>
                                <td>{booking.checkInDate}</td>
                                <td>{booking.checkOutDate}</td>
                                <td>{booking.totalNumOfGuest}</td>

                                <td>
                                    <button
                                        className="manage-button"
                                        onClick={() =>
                                            navigate(`/admin/edit-booking/${booking.bookingConfirmationCode}`)
                                        }
                                    >
                                        Manage
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>

            <Pagination
                roomsPerPage={bookingsPerPage}
                totalRooms={filteredBookings.length}
                currentPage={currentPage}
                paginate={paginate}
            />

        </div>
    );
};

export default ManageBookingsPage;