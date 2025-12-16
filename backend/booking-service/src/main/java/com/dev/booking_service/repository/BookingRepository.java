package com.dev.booking_service.repository;

import com.dev.booking_service.model.Booking;
import com.dev.booking_service.model.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    Optional<Booking> findByBookingReference(String bookingReference);
    List<Booking> findByCustomerId(Long customerId);
    List<Booking> findByTourId(Long tourId);
    List<Booking> findByStatus(BookingStatus status);
    List<Booking> findByStartDateBetween(LocalDate start, LocalDate end);
    List<Booking> findByCustomerEmail(String email);
}


