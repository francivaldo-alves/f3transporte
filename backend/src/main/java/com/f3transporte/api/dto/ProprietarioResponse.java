package com.f3transporte.api.dto;

public record ProprietarioResponse(
    Long id,
    String nome,
    String email,
    String telefone
) {}
