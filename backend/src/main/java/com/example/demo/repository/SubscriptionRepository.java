package com.example.demo.repository;

import com.example.demo.model.Subscription;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface SubscriptionRepository extends MongoRepository<Subscription, String> {

    List<Subscription> findByUserId(String userId);

    // ✅ prevent duplicate active subscription
    boolean existsByUserIdAndPlanIdAndStatus(
        String userId,
        String planId,
        String status
    );
}
