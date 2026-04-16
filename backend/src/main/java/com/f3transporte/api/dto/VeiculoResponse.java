package com.f3transporte.api.dto;

import com.f3transporte.domain.model.StatusVeiculo;
import java.time.OffsetDateTime;

public record VeiculoResponse(
    Long id,
    String marca,
    String modelo,
    String placa,
    StatusVeiculo status,
    OffsetDateTime dataCadastro,
    OffsetDateTime dataApreensao,
    ProprietarioResumoResponse proprietario
) {}
