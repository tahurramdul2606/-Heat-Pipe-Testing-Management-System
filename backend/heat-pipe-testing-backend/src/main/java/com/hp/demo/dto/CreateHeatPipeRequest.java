package com.hp.demo.dto;


import java.math.BigDecimal;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public class CreateHeatPipeRequest {

    @DecimalMin(value = "0.001", message = "Pipe thickness must be positive")
    private BigDecimal pipeThickness;

    @DecimalMin(value = "0.001", message = "Liquid quantity must be positive")
    private BigDecimal liquidQuantityMl;

    @NotBlank(message = "Wick material is required")
    @Pattern(regexp = "MESH|POWDER",
             message = "Wick material must be MESH or POWDER")
    private String wickMaterial;

    @DecimalMin(value = "0.001", message = "Inner wall thickness must be positive")
    private BigDecimal innerWallThickness;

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
}