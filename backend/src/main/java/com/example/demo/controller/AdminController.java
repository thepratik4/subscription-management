package com.example.demo.controller;


import com.example.demo.model.Plan;
import com.example.demo.repository.PlanRepository;
import com.example.demo.repository.SubscriptionRepository;
import com.example.demo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@CrossOrigin
public class AdminController {

    private final UserRepository userRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final PlanRepository planRepository;

    @GetMapping("/stats")
    public Map<String, Object> stats() {
        Map<String, Object> map = new HashMap<>();
        map.put("users", userRepository.count());
        map.put("subscriptions", subscriptionRepository.count());
        map.put("plans", planRepository.count());
        return map;
    }

    @GetMapping("/plans")
    public List<Plan> getPlans() {
        return planRepository.findAll();
    }

    @PostMapping("/plans")
    public Plan addPlan(@RequestBody Plan plan) {
        return planRepository.save(plan);
    }

    @PutMapping("/plans/{id}")
    public Plan update(@PathVariable String id, @RequestBody Plan plan) {
        Plan existing = planRepository.findById(id).orElseThrow();
        existing.setName(plan.getName());
        existing.setDescription(plan.getDescription());
        existing.setPrice(plan.getPrice());
        existing.setDurationDays(plan.getDurationDays());
        existing.setFeatures(plan.getFeatures());
        return planRepository.save(existing);
    }

    @DeleteMapping("/plans/{id}")
    public void delete(@PathVariable String id) {
        planRepository.deleteById(id);
    }
}
