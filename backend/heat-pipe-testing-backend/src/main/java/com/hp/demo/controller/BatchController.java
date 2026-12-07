package com.hp.demo.controller;


import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.hp.demo.dto.BatchResponse;
import com.hp.demo.dto.CreateBatchRequest;
import com.hp.demo.service.BatchService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/batches")
//@CrossOrigin(origins = "http://localhost:5173")
public class BatchController {

    private final BatchService batchService;

    public BatchController(BatchService batchService) {
        this.batchService = batchService;
    }

    // Create a new batch
    @PostMapping
    public ResponseEntity<BatchResponse> createBatch(
            @Valid @RequestBody CreateBatchRequest request) {

        BatchResponse response = batchService.createBatch(request);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // Get all batches
    @GetMapping
    public ResponseEntity<List<BatchResponse>> getAllBatches() {

        List<BatchResponse> batches = batchService.getAllBatches();

        return ResponseEntity.ok(batches);
    }

    // Get batch by ID
    @GetMapping("/{id}")
    public ResponseEntity<BatchResponse> getBatchById(
            @PathVariable Long id) {

        BatchResponse response = batchService.getBatchById(id);

        return ResponseEntity.ok(response);
    }
}