package com.hp.demo.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.hp.demo.entity.Batch;

import jakarta.persistence.LockModeType;

@Repository
public interface BatchRepository extends JpaRepository<Batch, Long> {
	boolean existsByBatchNumber(String batchNumber);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT b FROM Batch b WHERE b.batchId = :batchId")
    Optional<Batch> findByIdForUpdate(@Param("batchId") Long batchId);
}
