package com.hp.demo.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "batches")
public class Batch {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "batch_id")
	private Long batchId;

	@Column(name = "batch_number", unique = true, length = 30)
	private String batchNumber;

	@Column(name = "pipe_diameter", nullable = false, precision = 6, scale = 2)
	private BigDecimal pipeDiameter;

	@Column(name = "next_pipe_number", nullable = false)
	private Integer nextPipeNumber = 1;

	@Column(name = "next_test_number", nullable = false)
	private Integer nextTestNumber = 1;

	@Column(name = "created_at", insertable = false, updatable = false)
	private LocalDateTime createdAt;

	public Batch() {
		// TODO Auto-generated constructor stub
	}

	public Batch(String batchNumber, BigDecimal pipeDiameter, Integer nextPipeNumber, Integer nextTestNumber,
			LocalDateTime createdAt) {
		super();
		this.batchNumber = batchNumber;
		this.pipeDiameter = pipeDiameter;
		this.nextPipeNumber = nextPipeNumber;
		this.nextTestNumber = nextTestNumber;
		this.createdAt = createdAt;
	}

	// Getters and Setters
	public Long getBatchId() {
		return batchId;
	}

	public void setBatchId(Long batchId) {
		this.batchId = batchId;
	}

	public String getBatchNumber() {
		return batchNumber;
	}

	public void setBatchNumber(String batchNumber) {
		this.batchNumber = batchNumber;
	}

	public BigDecimal getPipeDiameter() {
		return pipeDiameter;
	}

	public void setPipeDiameter(BigDecimal pipeDiameter) {
		this.pipeDiameter = pipeDiameter;
	}

	public Integer getNextPipeNumber() {
		return nextPipeNumber;
	}

	public void setNextPipeNumber(Integer nextPipeNumber) {
		this.nextPipeNumber = nextPipeNumber;
	}

	public Integer getNextTestNumber() {
		return nextTestNumber;
	}

	public void setNextTestNumber(Integer nextTestNumber) {
		this.nextTestNumber = nextTestNumber;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

}
