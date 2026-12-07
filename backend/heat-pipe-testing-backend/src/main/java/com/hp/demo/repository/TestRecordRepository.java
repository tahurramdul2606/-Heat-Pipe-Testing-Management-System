package com.hp.demo.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hp.demo.entity.TestRecord;

@Repository
public interface TestRecordRepository extends JpaRepository<TestRecord, Long> {
	
	List<TestRecord> findByBatch_BatchId(Long batchId);

    List<TestRecord> findByHeatPipe_PipeId(Long pipeId);

    boolean existsByBatch_BatchIdAndTestNumber(
        Long batchId,
        Integer testNumber
    );
    
    Optional<TestRecord> findByTestIdAndBatch_BatchId(
            Long testId, Long batchId);

}
