package com.hp.demo.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.hp.demo.dto.CreateTestRecordRequest;
import com.hp.demo.dto.TestRecordResponse;
import com.hp.demo.dto.UpdateTestRecordRequest;
import com.hp.demo.service.TestRecordService;

import jakarta.validation.Valid;

@RestController
//@CrossOrigin(origins = "http://localhost:5173")
public class TestRecordController {

    private final TestRecordService testRecordService;

    public TestRecordController(TestRecordService testRecordService) {
        this.testRecordService = testRecordService;
    }

    // Add a test record to a batch
    @PostMapping("/api/batches/{batchId}/tests")
    public ResponseEntity<TestRecordResponse> addTestRecord(
            @PathVariable Long batchId,
            @Valid @RequestBody CreateTestRecordRequest request) {

        TestRecordResponse response =
                testRecordService.addTestRecord(batchId, request);

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // Get all tests in a batch
    @GetMapping("/api/batches/{batchId}/tests")
    public ResponseEntity<List<TestRecordResponse>> getTestsByBatch(
            @PathVariable Long batchId) {

        List<TestRecordResponse> tests =
                testRecordService.getTestsByBatch(batchId);

        return ResponseEntity.ok(tests);
    }

    // Get all tests for a particular pipe
    @GetMapping("/api/pipes/{pipeId}/tests")
    public ResponseEntity<List<TestRecordResponse>> getTestsByPipe(
            @PathVariable Long pipeId) {

        List<TestRecordResponse> tests =
                testRecordService.getTestsByPipe(pipeId);

        return ResponseEntity.ok(tests);
    }
    
    //Update test record
    @PutMapping("/api/batches/{batchId}/tests/{testId}")
    public ResponseEntity<TestRecordResponse> updateTestRecord(
            @PathVariable Long batchId,
            @PathVariable Long testId,
            @Valid @RequestBody UpdateTestRecordRequest request) {

        TestRecordResponse response =
                testRecordService.updateTestRecord(batchId, testId, request);

        return ResponseEntity.ok(response);
    }
    
    //Delete test record
    @DeleteMapping("/api/batches/{batchId}/tests/{testId}")
    public ResponseEntity<Void> deleteTestRecord(
            @PathVariable Long batchId,
            @PathVariable Long testId) {

        testRecordService.deleteTestRecord(batchId, testId);

        return ResponseEntity.noContent().build();
    }
}