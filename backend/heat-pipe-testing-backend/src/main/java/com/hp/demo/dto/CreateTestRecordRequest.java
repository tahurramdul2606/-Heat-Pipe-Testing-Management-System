package com.hp.demo.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

public class CreateTestRecordRequest {

    @NotNull(message = "Pipe ID is required")
    private Long pipeId;

    private BigDecimal angle;

    @NotNull(message = "Power is required")
    @DecimalMin(value = "0.01", message = "Power must be greater than zero")
    private BigDecimal powerW;

    private BigDecimal voltageV;

    private BigDecimal currentA;

    @NotNull(message = "Hot side temperature is required")
    private BigDecimal hotSideT1;

    @NotNull(message = "Cold side temperature is required")
    private BigDecimal coldSideT2;

    private BigDecimal ambientT3;

    @NotNull(message = "Duration is required")
    @DecimalMin(value = "0.01", message = "Duration must be greater than zero")
    private BigDecimal durationMinutes;

    @NotNull(message = "Test date and time are required")
    private LocalDateTime testedAt;

    public Long getPipeId() {
        return pipeId;
    }

    public void setPipeId(Long pipeId) {
        this.pipeId = pipeId;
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
}