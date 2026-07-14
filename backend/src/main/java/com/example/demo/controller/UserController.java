package com.example.demo.controller;

import com.example.demo.model.Subscription;
import com.example.demo.repository.SubscriptionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
@CrossOrigin
public class UserController {

    private final SubscriptionRepository subscriptionRepository;

    @GetMapping("/subscriptions/{userId}")
    public List<Subscription> getUserSubscriptions(@PathVariable String userId) {
        return subscriptionRepository.findByUserId(userId);
    }
}
