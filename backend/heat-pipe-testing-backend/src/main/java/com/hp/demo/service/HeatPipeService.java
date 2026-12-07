package com.hp.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hp.demo.dto.CreateHeatPipeRequest;
import com.hp.demo.dto.HeatPipeResponse;
import com.hp.demo.entity.Batch;
import com.hp.demo.entity.HeatPipe;
import com.hp.demo.repository.BatchRepository;
import com.hp.demo.repository.HeatPipeRepository;

import jakarta.persistence.EntityManager;

@Service
public class HeatPipeService {

    private final BatchRepository batchRepository;
    private final HeatPipeRepository heatPipeRepository;
    private final EntityManager entityManager;

    public HeatPipeService(
            BatchRepository batchRepository,
            HeatPipeRepository heatPipeRepository,
            EntityManager entityManager) {

        this.batchRepository = batchRepository;
        this.heatPipeRepository = heatPipeRepository;
        this.entityManager = entityManager;
    }

    @Transactional
    public HeatPipeResponse addHeatPipe(
            Long batchId,
            CreateHeatPipeRequest request) {

        Batch batch = batchRepository.findByIdForUpdate(batchId)
                .orElseThrow(() ->
                        new RuntimeException("Batch not found with ID: " + batchId)
                );

        HeatPipe pipe = new HeatPipe();

        pipe.setBatch(batch);
        pipe.setPipeNumber(batch.getNextPipeNumber());
        pipe.setPipeThickness(request.getPipeThickness());
        pipe.setLiquidQuantityMl(request.getLiquidQuantityMl());
        pipe.setWickMaterial(request.getWickMaterial());
        pipe.setInnerWallThickness(request.getInnerWallThickness());

        HeatPipe savedPipe = heatPipeRepository.saveAndFlush(pipe);

        batch.setNextPipeNumber(batch.getNextPipeNumber() + 1);

        entityManager.flush();
        entityManager.refresh(savedPipe);

        return mapToResponse(savedPipe);
    }

    
    public List<HeatPipeResponse> getPipesByBatch(Long batchId) {

        if (!batchRepository.existsById(batchId)) {
            throw new RuntimeException("Batch not found with ID: " + batchId);
        }

        return heatPipeRepository.findByBatch_BatchId(batchId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    
    public HeatPipeResponse getPipeById(Long pipeId) {

        HeatPipe pipe = heatPipeRepository.findById(pipeId)
                .orElseThrow(() ->
                        new RuntimeException("Pipe not found with ID: " + pipeId)
                );

        return mapToResponse(pipe);
    }

    
    private HeatPipeResponse mapToResponse(HeatPipe pipe) {

        return new HeatPipeResponse(
                pipe.getPipeId(),
                pipe.getBatch().getBatchId(),
                pipe.getBatch().getBatchNumber(),
                pipe.getPipeNumber(),
                pipe.getBatch().getPipeDiameter(),
                pipe.getPipeThickness(),
                pipe.getLiquidQuantityMl(),
                pipe.getWickMaterial(),
                pipe.getInnerWallThickness(),
                pipe.getCreatedAt()
        );
    }
}