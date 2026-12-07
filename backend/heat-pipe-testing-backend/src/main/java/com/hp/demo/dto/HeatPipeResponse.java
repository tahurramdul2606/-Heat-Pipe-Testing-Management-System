package com.hp.demo.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class HeatPipeResponse {

    private Long pipeId;
    private Long batchId;
    private String batchNumber;
    private Integer pipeNumber;
    private BigDecimal pipeDiameter;
    private BigDecimal pipeThickness;
    private BigDecimal liquidQuantityMl;
    private String wickMaterial;
    private BigDecimal innerWallThickness;
    private LocalDateTime createdAt;

    public HeatPipeResponse() {
    }

    public HeatPipeResponse(
            Long pipeId,
            Long batchId,
            String batchNumber,
            Integer pipeNumber,
            BigDecimal pipeDiameter,
            BigDecimal pipeThickness,
            BigDecimal liquidQuantityMl,
            String wickMaterial,
            BigDecimal innerWallThickness,
            LocalDateTime createdAt) {

        this.pipeId = pipeId;
        this.batchId = batchId;
        this.batchNumber = batchNumber;
        this.pipeNumber = pipeNumber;
        this.pipeDiameter = pipeDiameter;
        this.pipeThickness = pipeThickness;
        this.liquidQuantityMl = liquidQuantityMl;
        this.wickMaterial = wickMaterial;
        this.innerWallThickness = innerWallThickness;
        this.createdAt = createdAt;
    }

    public Long getPipeId() {
        return pipeId;
    }

    public void setPipeId(Long pipeId) {
        this.pipeId = pipeId;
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

    public Integer getPipeNumber() {
        return pipeNumber;
    }

    public void setPipeNumber(Integer pipeNumber) {
        this.pipeNumber = pipeNumber;
    }

    public BigDecimal getPipeDiameter() {
        return pipeDiameter;
    }

    public void setPipeDiameter(BigDecimal pipeDiameter) {
        this.pipeDiameter = pipeDiameter;
    }

    public BigDecimal getPipeThickness() {
        return pipeThickness;
    }

    public void setPipeThickness(BigDecimal pipeThickness) {
        this.pipeThickness = pipeThickness;
    }

    public BigDecimal getLiquidQuantityMl() {
        return liquidQuantityMl;
    }

    public void setLiquidQuantityMl(BigDecimal liquidQuantityMl) {
        this.liquidQuantityMl = liquidQuantityMl;
    }

    public String getWickMaterial() {
        return wickMaterial;
    }

    public void setWickMaterial(String wickMaterial) {
        this.wickMaterial = wickMaterial;
    }

    public BigDecimal getInnerWallThickness() {
        return innerWallThickness;
    }

    public void setInnerWallThickness(BigDecimal innerWallThickness) {
        this.innerWallThickness = innerWallThickness;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}