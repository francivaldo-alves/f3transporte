package com.f3transporte.api.controller;

import com.f3transporte.api.dto.AutuacaoRequest;
import com.f3transporte.api.dto.AutuacaoResponse;
import com.f3transporte.api.mapper.AutuacaoMapper;
import com.f3transporte.domain.model.Autuacao;
import com.f3transporte.domain.service.AutuacaoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/veiculos/{veiculoId}/autuacoes")
public class AutuacaoController {

    private final AutuacaoService autuacaoService;
    private final AutuacaoMapper autuacaoMapper;

    @GetMapping
    public List<AutuacaoResponse> listar(@PathVariable Long veiculoId) {
        return autuacaoMapper.toResponseList(autuacaoService.listarPorVeiculo(veiculoId));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AutuacaoResponse registrar(@PathVariable Long veiculoId, @Valid @RequestBody AutuacaoRequest request) {
        Autuacao autuacao = autuacaoMapper.toEntity(request);
        return autuacaoMapper.toResponse(autuacaoService.registrar(veiculoId, autuacao));
    }
}
