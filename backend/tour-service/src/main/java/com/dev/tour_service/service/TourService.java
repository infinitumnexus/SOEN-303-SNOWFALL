package com.dev.tour_service.service;

import com.dev.tour_service.exception.ResourceNotFoundException;
import com.dev.tour_service.model.Tour;
import com.dev.tour_service.model.Destination;
import com.dev.tour_service.repository.TourRepository;
import com.dev.tour_service.repository.DestinationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@Transactional
public class TourService {

    private final TourRepository tourRepository;
    private final DestinationRepository destinationRepository;

    @Autowired
    public TourService(TourRepository tourRepository, DestinationRepository destinationRepository) {
        this.tourRepository = tourRepository;
        this.destinationRepository = destinationRepository;
    }

    public List<Tour> getAllTours() {
        return tourRepository.findAll();
    }

    public List<Tour> getActiveTours() {
        return tourRepository.findByIsActiveTrue();
    }

    public Tour getTourById(Long id) {
        return tourRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Tour not found with id: " + id));
    }

    public Tour createTour(Tour tour) {
        return tourRepository.save(tour);
    }

    public Tour updateTour(Long id, Tour tourDetails) {
        Tour tour = getTourById(id);
        tour.setName(tourDetails.getName());
        tour.setDescription(tourDetails.getDescription());
        tour.setPricePerPerson(tourDetails.getPricePerPerson());
        tour.setDurationDays(tourDetails.getDurationDays());
        tour.setMaxGroupSize(tourDetails.getMaxGroupSize());
        tour.setDifficulty(tourDetails.getDifficulty());
        tour.setImageUrl(tourDetails.getImageUrl());
        tour.setInclusions(tourDetails.getInclusions());
        tour.setExclusions(tourDetails.getExclusions());
        tour.setIsActive(tourDetails.getIsActive());
        tour.setHighlights(tourDetails.getHighlights());
        if (tourDetails.getDestinations() != null) {
            tour.setDestinations(tourDetails.getDestinations());
        }
        return tourRepository.save(tour);
    }

    public void deleteTour(Long id) {
        Tour tour = getTourById(id);
        tourRepository.delete(tour);
    }

    public List<Tour> searchTours(String name) {
        return tourRepository.findByNameContainingIgnoreCase(name);
    }

    public List<Tour> findByPriceRange(BigDecimal minPrice, BigDecimal maxPrice) {
        return tourRepository.findByPriceRange(minPrice, maxPrice);
    }

    public List<Tour> findByDuration(Integer days) {
        return tourRepository.findByDuration(days);
    }

    public List<Tour> findByDestination(Long destinationId) {
        return tourRepository.findByDestinationId(destinationId);
    }

    public Tour addDestinationToTour(Long tourId, Long destinationId) {
        Tour tour = getTourById(tourId);
        Destination destination = destinationRepository.findById(destinationId)
                .orElseThrow(() -> new ResourceNotFoundException("Destination not found with id: " + destinationId));
        tour.getDestinations().add(destination);
        return tourRepository.save(tour);
    }
}

