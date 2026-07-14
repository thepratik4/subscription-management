package com.example.demo.controller;

import com.example.demo.model.Plan;
import com.example.demo.model.Subscription;
import com.example.demo.repository.PlanRepository;
import com.example.demo.repository.SubscriptionRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/subscriptions")
public class SubscriptionController {

    private final SubscriptionRepository subscriptionRepository;
    private final PlanRepository planRepository;

    public SubscriptionController(
            SubscriptionRepository subscriptionRepository,
            PlanRepository planRepository
    ) {
        this.subscriptionRepository = subscriptionRepository;
        this.planRepository = planRepository;
    }

    // ✅ SUBSCRIBE
    @PostMapping("/subscribe")
    public ResponseEntity<?> subscribeToPlan(@RequestBody SubscribeRequest request) {

        // Prevent duplicate active subscription
        boolean exists = subscriptionRepository
                .existsByUserIdAndPlanIdAndStatus(
                        request.getUserId(),
                        request.getPlanId(),
                        "active"
                );

        if (exists) {
            return ResponseEntity.badRequest()
                    .body("Already subscribed to this plan");
        }

        Plan plan = planRepository.findById(request.getPlanId())
                .orElseThrow(() -> new RuntimeException("Plan not found"));

        Subscription subscription = new Subscription();
        subscription.setUserId(request.getUserId());
        subscription.setPlanId(plan.getId());

        // ✅ STORE PLAN SNAPSHOT
        subscription.setPlan(plan);

        subscription.setStatus("active");
        subscription.setStartDate(LocalDate.now());
        subscription.setEndDate(
                LocalDate.now().plusDays(plan.getDurationDays())
        );

        return ResponseEntity.ok(subscriptionRepository.save(subscription));
    }

    // ✅ GET USER SUBSCRIPTIONS (WITH PLAN DATA)
    @GetMapping("/my")
    public ResponseEntity<List<Subscription>> getMySubscriptions(
            @RequestParam String userId
    ) {
        return ResponseEntity.ok(
                subscriptionRepository.findByUserId(userId)
        );
    }
}

// DTO
class SubscribeRequest {
    private String userId;
    private String planId;

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getPlanId() { return planId; }
    public void setPlanId(String planId) { this.planId = planId; }
}
