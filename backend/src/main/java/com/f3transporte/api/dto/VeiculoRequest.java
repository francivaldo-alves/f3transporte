package com.f3transporte.api.dto;

import com.f3transporte.api.validation.Placa;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record VeiculoRequest(
    @NotNull Long proprietarioId,
    @NotBlank String marca,
    @NotBlank String modelo,
    @NotBlank @Placa String placa
) {}
