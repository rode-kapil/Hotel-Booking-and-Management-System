package com.example.digitronstay.service.interfac;

import com.example.digitronstay.dto.Response;
import com.example.digitronstay.entity.Booking;

public interface IBookingService {

    Response saveBooking(Long roomId, Long userId, Booking bookingRequest);

    Response findBookingByConfirmationCode(String confirmationCode);

    Response getAllBookings();

    Response cancelBooking(Long bookingId);

}
