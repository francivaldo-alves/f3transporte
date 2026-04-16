package com.f3transporte.api.controller;

import com.f3transporte.api.dto.VeiculoAtualizarRequest;
import com.f3transporte.api.dto.VeiculoRequest;
import com.f3transporte.api.dto.VeiculoResponse;
import com.f3transporte.api.mapper.VeiculoMapper;
import com.f3transporte.domain.model.Proprietario;
import com.f3transporte.domain.model.Veiculo;
import com.f3transporte.domain.service.ProprietarioService;
import com.f3transporte.domain.service.VeiculoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/veiculos")
public class VeiculoController {

    private final VeiculoService veiculoService;
    private final ProprietarioService proprietarioService;
    private final VeiculoMapper veiculoMapper;

    @GetMapping
    public List<VeiculoResponse> listar() {
        return veiculoMapper.toResponseList(veiculoService.listar());
    }

    @GetMapping("/{id}")
    public VeiculoResponse buscar(@PathVariable Long id) {
        return veiculoMapper.toResponse(veiculoService.buscar(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public VeiculoResponse criar(@Valid @RequestBody VeiculoRequest request) {
        Veiculo veiculo = veiculoMapper.toEntity(request);
        
        Proprietario proprietario = proprietarioService.buscar(request.proprietarioId());
        veiculo.setProprietario(proprietario);
        
        return veiculoMapper.toResponse(veiculoService.salvar(veiculo));
    }

    @PutMapping("/{id}")
    public VeiculoResponse atualizar(@PathVariable Long id, @Valid @RequestBody VeiculoAtualizarRequest request) {
        Veiculo veiculo = veiculoService.buscar(id);
        veiculoMapper.updateEntity(request, veiculo);
        
        Proprietario proprietario = proprietarioService.buscar(request.proprietarioId());
        veiculo.setProprietario(proprietario);
        
        return veiculoMapper.toResponse(veiculoService.salvar(veiculo));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        veiculoService.excluir(id);
    }

    @PutMapping("/{id}/apreensao")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void apreender(@PathVariable Long id) {
        veiculoService.apreender(id);
    }

    @DeleteMapping("/{id}/apreensao")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removerApreensao(@PathVariable Long id) {
        veiculoService.liberar(id);
    }
}
