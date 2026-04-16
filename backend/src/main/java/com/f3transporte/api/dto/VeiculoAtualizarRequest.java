package com.f3transporte.api.dto;

import com.f3transporte.api.validation.Placa;
import com.f3transporte.domain.model.StatusVeiculo;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record VeiculoAtualizarRequest(
    @NotNull Long proprietarioId,
    @NotBlank String marca,
    @NotBlank String modelo,
    @NotBlank @Placa String placa,
    StatusVeiculo status
) {}
