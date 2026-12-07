package com.hp.demo.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class TestRecordResponse {

    private Long testId;
    private Long batchId;
    private String batchNumber;
    private Long pipeId;
    private Integer pipeNumber;
    private Integer testNumber;

    private BigDecimal angle;
    private BigDecimal powerW;
    private BigDecimal voltageV;
    private BigDecimal currentA;

    private BigDecimal hotSideT1;
    private BigDecimal coldSideT2;
    private BigDecimal ambientT3;
    private BigDecimal deltaT;

    private BigDecimal durationMinutes;
    private LocalDateTime testedAt;

    public TestRecordResponse() {
    }

    public TestRecordResponse(
            Long testId,
            Long batchId,
            String batchNumber,
            Long pipeId,
            Integer pipeNumber,
            Integer testNumber,
            BigDecimal angle,
            BigDecimal powerW,
            BigDecimal voltageV,
            BigDecimal currentA,
            BigDecimal hotSideT1,
            BigDecimal coldSideT2,
            BigDecimal ambientT3,
            BigDecimal deltaT,
            BigDecimal durationMinutes,
            LocalDateTime testedAt) {

        this.testId = testId;
        this.batchId = batchId;
        this.batchNumber = batchNumber;
        this.pipeId = pipeId;
        this.pipeNumber = pipeNumber;
        this.testNumber = testNumber;
        this.angle = angle;
        this.powerW = powerW;
        this.voltageV = voltageV;
        this.currentA = currentA;
        this.hotSideT1 = hotSideT1;
        this.coldSideT2 = coldSideT2;
        this.ambientT3 = ambientT3;
        this.deltaT = deltaT;
        this.durationMinutes = durationMinutes;
        this.testedAt = testedAt;
    }

    // Getters and setters

    public Long getTestId() { return testId; }
    public void setTestId(Long testId) { this.testId = testId; }

    public Long getBatchId() { return batchId; }
    public void setBatchId(Long batchId) { this.batchId = batchId; }

    public String getBatchNumber() { return batchNumber; }
    public void setBatchNumber(String batchNumber) { this.batchNumber = batchNumber; }

    public Long getPipeId() { return pipeId; }
    public void setPipeId(Long pipeId) { this.pipeId = pipeId; }

    public Integer getPipeNumber() { return pipeNumber; }
    public void setPipeNumber(Integer pipeNumber) { this.pipeNumber = pipeNumber; }

    public Integer getTestNumber() { return testNumber; }
    public void setTestNumber(Integer testNumber) { this.testNumber = testNumber; }

    public BigDecimal getAngle() { return angle; }
    public void setAngle(BigDecimal angle) { this.angle = angle; }

    public BigDecimal getPowerW() { return powerW; }
    public void setPowerW(BigDecimal powerW) { this.powerW = powerW; }

    public BigDecimal getVoltageV() { return voltageV; }
    public void setVoltageV(BigDecimal voltageV) { this.voltageV = voltageV; }

    public BigDecimal getCurrentA() { return currentA; }
    public void setCurrentA(BigDecimal currentA) { this.currentA = currentA; }

    public BigDecimal getHotSideT1() { return hotSideT1; }
    public void setHotSideT1(BigDecimal hotSideT1) { this.hotSideT1 = hotSideT1; }

    public BigDecimal getColdSideT2() { return coldSideT2; }
    public void setColdSideT2(BigDecimal coldSideT2) { this.coldSideT2 = coldSideT2; }

    public BigDecimal getAmbientT3() { return ambientT3; }
    public void setAmbientT3(BigDecimal ambientT3) { this.ambientT3 = ambientT3; }

    public BigDecimal getDeltaT() { return deltaT; }
    public void setDeltaT(BigDecimal deltaT) { this.deltaT = deltaT; }

    public BigDecimal getDurationMinutes() { return durationMinutes; }
    public void setDurationMinutes(BigDecimal durationMinutes) { this.durationMinutes = durationMinutes; }

    public LocalDateTime getTestedAt() { return testedAt; }
    public void setTestedAt(LocalDateTime testedAt) { this.testedAt = testedAt; }
}