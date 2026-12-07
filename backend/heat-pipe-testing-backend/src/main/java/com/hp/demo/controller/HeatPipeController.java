package com.hp.demo.controller;


import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.hp.demo.dto.CreateHeatPipeRequest;
import com.hp.demo.dto.HeatPipeResponse;
import com.hp.demo.service.HeatPipeService;

import jakarta.validation.Valid;

@RestController
//@CrossOrigin(origins = "http://localhost:5173")
public class HeatPipeController {

    private final HeatPipeService heatPipeService;

    public HeatPipeController(HeatPipeService heatPipeService) {
        this.heatPipeService = heatPipeService;
    }

    // Add a new heat pipe to a batch
    @PostMapping("/api/batches/{batchId}/pipes")
    public ResponseEntity<HeatPipeResponse> addHeatPipe(
            @PathVariable Long batchId,
            @Valid @RequestBody CreateHeatPipeRequest request) {

        HeatPipeResponse response =
                heatPipeService.addHeatPipe(batchId, request);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // Get all pipes belonging to a batch
    @GetMapping("/api/batches/{batchId}/pipes")
    public ResponseEntity<List<HeatPipeResponse>> getPipesByBatch(
            @PathVariable Long batchId) {

        List<HeatPipeResponse> pipes =
                heatPipeService.getPipesByBatch(batchId);

        return ResponseEntity.ok(pipes);
    }

    // Get a specific pipe by ID
    @GetMapping("/api/pipes/{pipeId}")
    public ResponseEntity<HeatPipeResponse> getPipeById(
            @PathVariable Long pipeId) {

        HeatPipeResponse response =
                heatPipeService.getPipeById(pipeId);

        return ResponseEntity.ok(response);
    }
}