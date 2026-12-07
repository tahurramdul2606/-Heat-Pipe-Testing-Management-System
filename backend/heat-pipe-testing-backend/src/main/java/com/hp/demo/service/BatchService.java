package com.hp.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hp.demo.dto.BatchResponse;
import com.hp.demo.dto.CreateBatchRequest;
import com.hp.demo.entity.Batch;
import com.hp.demo.repository.BatchRepository;
import jakarta.persistence.EntityManager;

@Service
public class BatchService {

    private final BatchRepository batchRepository;
    private final EntityManager entityManager;

    public BatchService(
            BatchRepository batchRepository,
            EntityManager entityManager) {

        this.batchRepository = batchRepository;
        this.entityManager = entityManager;
    }

    @Transactional
    public BatchResponse createBatch(CreateBatchRequest request) {

        Batch batch = new Batch();

        batch.setPipeDiameter(request.getPipeDiameter());
        batch.setNextPipeNumber(1);
        batch.setNextTestNumber(1);

        Batch savedBatch = batchRepository.saveAndFlush(batch);

        String batchNumber = String.format(
                "BATCH-%06d",
                savedBatch.getBatchId()
        );

        savedBatch.setBatchNumber(batchNumber);

        savedBatch = batchRepository.saveAndFlush(savedBatch);
        entityManager.refresh(savedBatch);

        return new BatchResponse(
                savedBatch.getBatchId(),
                savedBatch.getBatchNumber(),
                savedBatch.getPipeDiameter(),
                savedBatch.getCreatedAt()
        );
    }

    
    public List<BatchResponse> getAllBatches() {

        return batchRepository.findAll()
                .stream()
                .map(batch -> new BatchResponse(
                        batch.getBatchId(),
                        batch.getBatchNumber(),
                        batch.getPipeDiameter(),
                        batch.getCreatedAt()
                ))
                .toList();
    }

    
    public BatchResponse getBatchById(Long batchId) {

        Batch batch = batchRepository.findById(batchId)
                .orElseThrow(() ->
                        new RuntimeException("Batch not found with ID: " + batchId)
                );

        return new BatchResponse(
                batch.getBatchId(),
                batch.getBatchNumber(),
                batch.getPipeDiameter(),
                batch.getCreatedAt()
        );
    }
}