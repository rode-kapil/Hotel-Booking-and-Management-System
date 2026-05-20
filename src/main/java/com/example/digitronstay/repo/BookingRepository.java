package com.example.digitronstay.repo;

import com.example.digitronstay.entity.Booking;
import com.example.digitronstay.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    Optional<Booking> findByBookingConfirmationCode(String confirmationCode);

}
