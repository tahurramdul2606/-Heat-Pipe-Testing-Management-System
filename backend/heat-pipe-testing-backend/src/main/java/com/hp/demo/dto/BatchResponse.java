package com.hp.demo.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

//batch information returned by our backend to React.
public class BatchResponse {

    private Long batchId;
    private String batchNumber;
    private BigDecimal pipeDiameter;
    private LocalDateTime createdAt;

    public BatchResponse() {
    }

    public BatchResponse(
            Long batchId,
            String batchNumber,
            BigDecimal pipeDiameter,
            LocalDateTime createdAt) {

        this.batchId = batchId;
        this.batchNumber = batchNumber;
        this.pipeDiameter = pipeDiameter;
        this.createdAt = createdAt;
    }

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

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}