package com.f3transporte.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public record AutuacaoRequest(
    @NotBlank String descricao,
    @NotNull BigDecimal valorMulta
) {}
