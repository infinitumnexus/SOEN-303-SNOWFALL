package com.dev.hotel_service.controller;

import com.dev.hotel_service.model.Hotel;
import com.dev.hotel_service.model.Room;
import com.dev.hotel_service.service.HotelService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hotels")
public class HotelController {

    private final HotelService hotelService;

    @Autowired
    public HotelController(HotelService hotelService) {
        this.hotelService = hotelService;
    }

    @GetMapping
    public ResponseEntity<List<Hotel>> getAllHotels() {
        return ResponseEntity.ok(hotelService.getAllHotels());
    }

    @GetMapping("/active")
    public ResponseEntity<List<Hotel>> getActiveHotels() {
        return ResponseEntity.ok(hotelService.getActiveHotels());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Hotel> getHotelById(@PathVariable Long id) {
        return ResponseEntity.ok(hotelService.getHotelById(id));
    }

    @PostMapping
    public ResponseEntity<Hotel> createHotel(@Valid @RequestBody Hotel hotel) {
        Hotel createdHotel = hotelService.createHotel(hotel);
        return new ResponseEntity<>(createdHotel, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Hotel> updateHotel(@PathVariable Long id, @Valid @RequestBody Hotel hotel) {
        return ResponseEntity.ok(hotelService.updateHotel(id, hotel));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteHotel(@PathVariable Long id) {
        hotelService.deleteHotel(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/search/location")
    public ResponseEntity<List<Hotel>> searchByLocation(@RequestParam String location) {
        return ResponseEntity.ok(hotelService.searchByLocation(location));
    }

    @GetMapping("/search/name")
    public ResponseEntity<List<Hotel>> searchByName(@RequestParam String name) {
        return ResponseEntity.ok(hotelService.searchByName(name));
    }

    @GetMapping("/rating/{minRating}")
    public ResponseEntity<List<Hotel>> findByMinRating(@PathVariable Integer minRating) {
        return ResponseEntity.ok(hotelService.findByMinRating(minRating));
    }

    @PostMapping("/{hotelId}/rooms")
    public ResponseEntity<Room> addRoomToHotel(
            @PathVariable Long hotelId,
            @Valid @RequestBody Room room) {
        Room createdRoom = hotelService.addRoomToHotel(hotelId, room);
        return new ResponseEntity<>(createdRoom, HttpStatus.CREATED);
    }

    @GetMapping("/{hotelId}/rooms")
    public ResponseEntity<List<Room>> getRoomsByHotel(@PathVariable Long hotelId) {
        return ResponseEntity.ok(hotelService.getRoomsByHotel(hotelId));
    }
}

