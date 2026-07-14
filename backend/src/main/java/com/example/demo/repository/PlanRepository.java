package com.example.demo.repository;

import com.example.demo.model.Plan;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface PlanRepository extends MongoRepository<Plan, String> {

    // For showing only active plans (optional)
    List<Plan> findByIsActiveTrue();
}
