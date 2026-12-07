package com.hp.demo.dto;


import java.math.BigDecimal;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

public class CreateBatchRequest {

    @NotNull(message = "Pipe diameter is required")
    @DecimalMin(value = "0.01", message = "Pipe diameter must be greater than zero")
    private BigDecimal pipeDiameter;

    public BigDecimal getPipeDiameter() {
        return pipeDiameter;
    }

    public void setPipeDiameter(BigDecimal pipeDiameter) {
        this.pipeDiameter = pipeDiameter;
    }
}
