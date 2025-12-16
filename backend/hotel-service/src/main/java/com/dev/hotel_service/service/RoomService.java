package com.dev.hotel_service.service;

import com.dev.hotel_service.exception.ResourceNotFoundException;
import com.dev.hotel_service.model.Room;
import com.dev.hotel_service.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@Transactional
public class RoomService {

    private final RoomRepository roomRepository;

    @Autowired
    public RoomService(RoomRepository roomRepository) {
        this.roomRepository = roomRepository;
    }

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    public Room getRoomById(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found with id: " + id));
    }

    public Room createRoom(Room room) {
        return roomRepository.save(room);
    }

    public Room updateRoom(Long id, Room roomDetails) {
        Room room = getRoomById(id);
        room.setRoomType(roomDetails.getRoomType());
        room.setDescription(roomDetails.getDescription());
        room.setPricePerNight(roomDetails.getPricePerNight());
        room.setCapacity(roomDetails.getCapacity());
        room.setQuantity(roomDetails.getQuantity());
        room.setImageUrl(roomDetails.getImageUrl());
        room.setAmenities(roomDetails.getAmenities());
        room.setIsAvailable(roomDetails.getIsAvailable());
        return roomRepository.save(room);
    }

    public void deleteRoom(Long id) {
        Room room = getRoomById(id);
        roomRepository.delete(room);
    }

    public List<Room> getAvailableRooms() {
        return roomRepository.findByIsAvailableTrue();
    }

    public List<Room> searchByType(String type) {
        return roomRepository.findByRoomTypeContainingIgnoreCase(type);
    }

    public List<Room> findByMaxPrice(BigDecimal maxPrice) {
        return roomRepository.findByPricePerNightLessThanEqual(maxPrice);
    }
}

