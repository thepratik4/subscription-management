package com.example.demo.model;


import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

@Data
@Document(collection = "plans")
public class Plan {
    @Id
    private String id;
    private String name;
    private String description;
    private double price;
    private int durationDays;
    private List<String> features;

      private boolean isActive = true;
}
