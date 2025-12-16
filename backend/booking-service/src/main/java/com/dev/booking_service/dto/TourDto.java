package com.dev.booking_service.dto;

import lombok.*;
import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TourDto {
    private Long id;
    private String name;
    private String description;
    private BigDecimal pricePerPerson;
    private Integer durationDays;
    private Integer maxGroupSize;
    private String difficulty;
    private String imageUrl;
    private Boolean isActive;
}

