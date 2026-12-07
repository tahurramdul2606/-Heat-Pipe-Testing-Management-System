package com.hp.demo.entity;


import java.math.BigDecimal;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;

@Entity
@Table(
	    name = "heat_pipes",
	    uniqueConstraints = {
	        @UniqueConstraint(
	            name = "uq_batch_pipe_number",
	            columnNames = {"batch_id", "pipe_number"}
	        ),
	        @UniqueConstraint(
	            name = "uq_batch_pipe_id",
	            columnNames = {"batch_id", "pipe_id"}
	        )
	    }
	)
public class HeatPipe {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "pipe_id")
    private Long pipeId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "batch_id", nullable = false)
    private Batch batch;

    @Column(name = "pipe_number", nullable = false)
    private Integer pipeNumber;

    @Column(name = "pipe_thickness", precision = 8, scale = 3)
    private BigDecimal pipeThickness;

    @Column(name = "liquid_quantity_ml", precision = 8, scale = 3)
    private BigDecimal liquidQuantityMl;

    @Column(name = "wick_material", nullable = false, length = 10)
    private String wickMaterial;

    @Column(name = "inner_wall_thickness", precision = 8, scale = 3)
    private BigDecimal innerWallThickness;

    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;

    // Getters and Setters

    public Long getPipeId() {
        return pipeId;
    }

    public void setPipeId(Long pipeId) {
        this.pipeId = pipeId;
    }

    public Batch getBatch() {
        return batch;
    }

    public void setBatch(Batch batch) {
        this.batch = batch;
    }

    public Integer getPipeNumber() {
        return pipeNumber;
    }

    public void setPipeNumber(Integer pipeNumber) {
        this.pipeNumber = pipeNumber;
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
