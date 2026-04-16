package com.f3transporte.api.dto;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

public record AutuacaoResponse(
    Long id,
    String descricao,
    BigDecimal valorMulta,
    OffsetDateTime dataOcorrencia
) {}
