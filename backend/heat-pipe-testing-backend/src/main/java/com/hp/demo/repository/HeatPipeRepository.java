package com.hp.demo.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hp.demo.entity.HeatPipe;

@Repository
public interface HeatPipeRepository extends JpaRepository<HeatPipe, Long> {
	
	List<HeatPipe> findByBatch_BatchId(Long batchId);

    Optional<HeatPipe> findByBatch_BatchIdAndPipeNumber(
        Long batchId,
        Integer pipeNumber
    );

    Optional<HeatPipe> findByBatch_BatchIdAndPipeId(
            Long batchId, Long pipeId);
}
