package com.dev.tour_service.repository;

import com.dev.tour_service.model.Tour;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.util.List;

@Repository
public interface TourRepository extends JpaRepository<Tour, Long> {
    List<Tour> findByIsActiveTrue();

    List<Tour> findByNameContainingIgnoreCase(String name);

    @Query("SELECT t FROM Tour t WHERE t.pricePerPerson BETWEEN :minPrice AND :maxPrice AND t.isActive = true")
    List<Tour> findByPriceRange(@Param("minPrice") BigDecimal minPrice, @Param("maxPrice") BigDecimal maxPrice);

    @Query("SELECT t FROM Tour t WHERE t.durationDays = :days AND t.isActive = true")
    List<Tour> findByDuration(@Param("days") Integer days);

    @Query("SELECT t FROM Tour t JOIN t.destinations d WHERE d.id = :destinationId AND t.isActive = true")
    List<Tour> findByDestinationId(@Param("destinationId") Long destinationId);
}


