package com.dev.hotel_service.repository;

import com.dev.hotel_service.model.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.util.List;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {
    List<Room> findByHotelId(Long hotelId);
    List<Room> findByIsAvailableTrue();
    List<Room> findByRoomTypeContainingIgnoreCase(String roomType);
    List<Room> findByPricePerNightLessThanEqual(BigDecimal maxPrice);
}

