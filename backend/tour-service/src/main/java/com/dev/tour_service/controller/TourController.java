package com.dev.tour_service.controller;

import com.dev.tour_service.model.Tour;
import com.dev.tour_service.service.TourService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/tours")
public class TourController {

    private final TourService tourService;

    @Autowired
    public TourController(TourService tourService) {
        this.tourService = tourService;
    }

    @GetMapping
    public ResponseEntity<List<Tour>> getAllTours() {
        return ResponseEntity.ok(tourService.getAllTours());
    }

    @GetMapping("/active")
    public ResponseEntity<List<Tour>> getActiveTours() {
        return ResponseEntity.ok(tourService.getActiveTours());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Tour> getTourById(@PathVariable Long id) {
        return ResponseEntity.ok(tourService.getTourById(id));
    }

    @PostMapping
    public ResponseEntity<Tour> createTour(@Valid @RequestBody Tour tour) {
        Tour createdTour = tourService.createTour(tour);
        return new ResponseEntity<>(createdTour, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Tour> updateTour(@PathVariable Long id, @Valid @RequestBody Tour tour) {
        return ResponseEntity.ok(tourService.updateTour(id, tour));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTour(@PathVariable Long id) {
        tourService.deleteTour(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/search")
    public ResponseEntity<List<Tour>> searchTours(@RequestParam String name) {
        return ResponseEntity.ok(tourService.searchTours(name));
    }

    @GetMapping("/price-range")
    public ResponseEntity<List<Tour>> findByPriceRange(
            @RequestParam BigDecimal minPrice,
            @RequestParam BigDecimal maxPrice) {
        return ResponseEntity.ok(tourService.findByPriceRange(minPrice, maxPrice));
    }

    @GetMapping("/duration/{days}")
    public ResponseEntity<List<Tour>> findByDuration(@PathVariable Integer days) {
        return ResponseEntity.ok(tourService.findByDuration(days));
    }

    @GetMapping("/destination/{destinationId}")
    public ResponseEntity<List<Tour>> findByDestination(@PathVariable Long destinationId) {
        return ResponseEntity.ok(tourService.findByDestination(destinationId));
    }

    @PostMapping("/{tourId}/destinations/{destinationId}")
    public ResponseEntity<Tour> addDestinationToTour(
            @PathVariable Long tourId,
            @PathVariable Long destinationId) {
        return ResponseEntity.ok(tourService.addDestinationToTour(tourId, destinationId));
    }
}
