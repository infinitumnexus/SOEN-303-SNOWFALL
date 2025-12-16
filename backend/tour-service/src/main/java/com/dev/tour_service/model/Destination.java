package com.dev.tour_service.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "destinations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Destination {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Destination name is required")
    @Column(nullable = false)
    private String name;

    @Column(length = 1000)
    private String description;

    private String region;

    private String imageUrl;

    @Column(length = 500)
    private String highlights;

    @ManyToMany(mappedBy = "destinations")
    @JsonIgnore
    private List<Tour> tours = new ArrayList<>();
}

