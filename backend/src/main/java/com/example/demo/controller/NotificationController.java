package com.example.demo.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@CrossOrigin
public class NotificationController {

    // ✅ matches frontend: /api/notifications/my
    @GetMapping("/my")
    public List<Map<String, String>> getMyNotifications(
            @RequestParam String userId
    ) {
        // TEMP dummy notifications
        return List.of(
            Map.of("message", "Your subscription expires in 3 days"),
            Map.of("message", "New plan available")
        );
    }
}
