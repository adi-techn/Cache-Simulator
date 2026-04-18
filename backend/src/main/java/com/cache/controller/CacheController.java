package com.cache.controller;

import com.cache.service.CacheService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/cache")
@CrossOrigin
public class CacheController {

    private final CacheService service;

    public CacheController(CacheService service) {
        this.service = service;
    }

    @GetMapping("/init")
    public String init(@RequestParam String type, @RequestParam int capacity) {
        service.init(type, capacity);
        return ("Cache initialized: " + type + "(Current capacity : "+ capacity+")");
    }

    @GetMapping("/put")
    public String put(@RequestParam int key, @RequestParam int value) {
        service.put(key, value);
        return "Inserted (" + key + "," + value + ")";
    }

    @GetMapping("/get")
    public int get(@RequestParam int key) {
        return service.get(key);
    }

    @GetMapping("/display")
    public String display() {
        return service.display();
    }
    @GetMapping("/test")
    public String test() {
        return "Backend is running!";
    }
}