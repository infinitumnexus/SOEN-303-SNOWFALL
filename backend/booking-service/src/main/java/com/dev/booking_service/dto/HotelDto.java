package com.dev.booking_service.dto;


import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HotelDto {
    private Long id;
    private String name;
    private String description;
    private String location;
    private Integer starRating;
    private String imageUrl;
    private Boolean isActive;
}
