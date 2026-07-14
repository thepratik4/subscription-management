package com.example.demo.controller;

import com.example.demo.model.Plan;
import com.example.demo.repository.PlanRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/plans")
@RequiredArgsConstructor
@CrossOrigin
public class PlanController {

    private final PlanRepository planRepository;

    /**
     * Get ALL plans (active + inactive)
     * Used by User Dashboard
     */
    @GetMapping
    public List<Plan> getAllPlans() {
        return planRepository.findAll();
    }

    /**
     * Get ONLY ACTIVE plans
     * (Optional endpoint)
     */
    @GetMapping("/active")
    public List<Plan> getActivePlans() {
        return planRepository.findByIsActiveTrue();
    }
}
