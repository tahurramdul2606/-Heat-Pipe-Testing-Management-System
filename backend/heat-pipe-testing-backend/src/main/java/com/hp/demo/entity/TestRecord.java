package com.hp.demo.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumns;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;

@Entity
@Table(name = "test_records", uniqueConstraints = {
		@UniqueConstraint(name = "uq_batch_test_number", columnNames = { "batch_id", "test_number" }) })
public class TestRecord {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "test_id")
	private Long testId;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "batch_id", nullable = false)
	private Batch batch;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "pipe_id", referencedColumnName = "pipe_id", nullable = false)
	private HeatPipe heatPipe;

	@Column(name = "test_number", nullable = false)
	private Integer testNumber;

	@Column(name = "angle", precision = 6, scale = 2)
	private BigDecimal angle;

	@Column(name = "power_w", precision = 8, scale = 2)
	private BigDecimal powerW;

	@Column(name = "voltage_v", precision = 8, scale = 2)
	private BigDecimal voltageV;

	@Column(name = "current_a", precision = 8, scale = 2)
	private BigDecimal currentA;

	@Column(name = "hot_side_t1", precision = 8, scale = 2)
	private BigDecimal hotSideT1;

	@Column(name = "cold_side_t2", precision = 8, scale = 2)
	private BigDecimal coldSideT2;

	@Column(name = "ambient_t3", precision = 8, scale = 2)
	private BigDecimal ambientT3;

	@Column(name = "delta_t", precision = 8, scale = 2, insertable = false, updatable = false)
	private BigDecimal deltaT;

	@Column(name = "duration_minutes", nullable = false, precision = 8, scale = 2)
	private BigDecimal durationMinutes;

	@Column(name = "tested_at", nullable = false)
	private LocalDateTime testedAt;

	@Column(name = "created_at", insertable = false, updatable = false)
	private LocalDateTime createdAt;

	@Column(name = "updated_at", insertable = false, updatable = false)
	private LocalDateTime updatedAt;

	// Getters and Setters

	public Long getTestId() {
		return testId;
	}

	public void setTestId(Long testId) {
		this.testId = testId;
	}

	public Batch getBatch() {
		return batch;
	}

	public void setBatch(Batch batch) {
		this.batch = batch;
	}

	public HeatPipe getHeatPipe() {
		return heatPipe;
	}

	public void setHeatPipe(HeatPipe heatPipe) {
		this.heatPipe = heatPipe;
	}

	public Integer getTestNumber() {
		return testNumber;
	}

	public void setTestNumber(Integer testNumber) {
		this.testNumber = testNumber;
	}

	public BigDecimal getAngle() {
		return angle;
	}

	public void setAngle(BigDecimal angle) {
		this.angle = angle;
	}

	public BigDecimal getPowerW() {
		return powerW;
	}

	public void setPowerW(BigDecimal powerW) {
		this.powerW = powerW;
	}

	public BigDecimal getVoltageV() {
		return voltageV;
	}

	public void setVoltageV(BigDecimal voltageV) {
		this.voltageV = voltageV;
	}

	public BigDecimal getCurrentA() {
		return currentA;
	}

	public void setCurrentA(BigDecimal currentA) {
		this.currentA = currentA;
	}

	public BigDecimal getHotSideT1() {
		return hotSideT1;
	}

	public void setHotSideT1(BigDecimal hotSideT1) {
		this.hotSideT1 = hotSideT1;
	}

	public BigDecimal getColdSideT2() {
		return coldSideT2;
	}

	public void setColdSideT2(BigDecimal coldSideT2) {
		this.coldSideT2 = coldSideT2;
	}

	public BigDecimal getAmbientT3() {
		return ambientT3;
	}

	public void setAmbientT3(BigDecimal ambientT3) {
		this.ambientT3 = ambientT3;
	}

	public BigDecimal getDeltaT() {
		return deltaT;
	}

	public BigDecimal getDurationMinutes() {
		return durationMinutes;
	}

	public void setDurationMinutes(BigDecimal durationMinutes) {
		this.durationMinutes = durationMinutes;
	}

	public LocalDateTime getTestedAt() {
		return testedAt;
	}

	public void setTestedAt(LocalDateTime testedAt) {
		this.testedAt = testedAt;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public LocalDateTime getUpdatedAt() {
		return updatedAt;
	}
}