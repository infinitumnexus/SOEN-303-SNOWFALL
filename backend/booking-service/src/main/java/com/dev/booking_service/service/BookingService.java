package com.dev.booking_service.service;

import com.dev.booking_service.dto.BookingRequest;
import com.dev.booking_service.dto.TourDto;
import com.dev.booking_service.dto.HotelDto;
import com.dev.booking_service.exception.BookingException;
import com.dev.booking_service.exception.ResourceNotFoundException;
import com.dev.booking_service.model.Booking;
import com.dev.booking_service.model.BookingStatus;
import com.dev.booking_service.model.Customer;
import com.dev.booking_service.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@Transactional
public class BookingService {

    private final BookingRepository bookingRepository;
    private final CustomerService customerService;
    private final RestTemplate restTemplate;

    @Value("${tour.service.url}")
    private String tourServiceUrl;

    @Value("${hotel.service.url}")
    private String hotelServiceUrl;

    @Autowired
    public BookingService(BookingRepository bookingRepository, CustomerService customerService, RestTemplate restTemplate) {
        this.bookingRepository = bookingRepository;
        this.customerService = customerService;
        this.restTemplate = restTemplate;
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Booking getBookingById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));
    }

    public Booking getBookingByReference(String reference) {
        return bookingRepository.findByBookingReference(reference)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with reference: " + reference));
    }

    public Booking createBooking(BookingRequest request) {
        if (request.getEndDate().isBefore(request.getStartDate()) || request.getEndDate().isEqual(request.getStartDate())) {
            throw new BookingException("End date must be after start date");
        }

        TourDto tour = fetchTourDetails(request.getTourId());
        if (tour == null || !tour.getIsActive()) {
            throw new BookingException("Tour is not available for booking");
        }

        Customer customer = customerService.findOrCreateCustomer(
                request.getFirstName(),
                request.getLastName(),
                request.getEmail(),
                request.getPhoneNumber(),
                request.getNationality()
        );

        long days = ChronoUnit.DAYS.between(request.getStartDate(), request.getEndDate());
        BigDecimal totalPrice = tour.getPricePerPerson()
                .multiply(BigDecimal.valueOf(request.getNumberOfGuests()));

        Booking booking = Booking.builder()
                .tourId(request.getTourId())
                .hotelId(request.getHotelId())
                .customer(customer)
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .numberOfGuests(request.getNumberOfGuests())
                .totalPrice(totalPrice)
                .status(BookingStatus.PENDING)
                .specialRequests(request.getSpecialRequests())
                .build();

        return bookingRepository.save(booking);
    }

    public Booking updateBookingStatus(Long id, BookingStatus status) {
        Booking booking = getBookingById(id);
        booking.setStatus(status);
        return bookingRepository.save(booking);
    }

    public Booking confirmBooking(Long id) {
        return updateBookingStatus(id, BookingStatus.CONFIRMED);
    }

    public Booking cancelBooking(Long id) {
        Booking booking = getBookingById(id);
        if (booking.getStatus() == BookingStatus.COMPLETED) {
            throw new BookingException("Cannot cancel a completed booking");
        }
        booking.setStatus(BookingStatus.CANCELLED);
        return bookingRepository.save(booking);
    }

    public void deleteBooking(Long id) {
        Booking booking = getBookingById(id);
        bookingRepository.delete(booking);
    }

    public List<Booking> getBookingsByCustomer(Long customerId) {
        return bookingRepository.findByCustomerId(customerId);
    }

    public List<Booking> getBookingsByTour(Long tourId) {
        return bookingRepository.findByTourId(tourId);
    }

    public List<Booking> getBookingsByStatus(BookingStatus status) {
        return bookingRepository.findByStatus(status);
    }

    public List<Booking> getBookingsByDateRange(LocalDate start, LocalDate end) {
        return bookingRepository.findByStartDateBetween(start, end);
    }

    public List<Booking> getBookingsByEmail(String email) {
        return bookingRepository.findByCustomerEmail(email);
    }

    private TourDto fetchTourDetails(Long tourId) {
        try {
            return restTemplate.getForObject(tourServiceUrl + "/api/tours/" + tourId, TourDto.class);
        } catch (Exception e) {
            throw new BookingException("Failed to fetch tour details: " + e.getMessage());
        }
    }

    private HotelDto fetchHotelDetails(Long hotelId) {
        try {
            return restTemplate.getForObject(hotelServiceUrl + "/api/hotels/" + hotelId, HotelDto.class);
        } catch (Exception e) {
            return null;
        }
    }
}
