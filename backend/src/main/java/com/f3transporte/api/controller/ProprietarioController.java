package com.f3transporte.api.controller;

import com.f3transporte.api.dto.ProprietarioRequest;
import com.f3transporte.api.dto.ProprietarioResponse;
import com.f3transporte.api.mapper.ProprietarioMapper;
import com.f3transporte.domain.model.Proprietario;
import com.f3transporte.domain.service.ProprietarioService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/proprietarios")
public class ProprietarioController {

    private final ProprietarioService proprietarioService;
    private final ProprietarioMapper proprietarioMapper;

    @GetMapping
    public List<ProprietarioResponse> listar() {
        return proprietarioMapper.toResponseList(proprietarioService.listar());
    }

    @GetMapping("/{id}")
    public ProprietarioResponse buscar(@PathVariable Long id) {
        return proprietarioMapper.toResponse(proprietarioService.buscar(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ProprietarioResponse criar(@Valid @RequestBody ProprietarioRequest request) {
        Proprietario proprietario = proprietarioMapper.toEntity(request);
        return proprietarioMapper.toResponse(proprietarioService.salvar(proprietario));
    }

    @PutMapping("/{id}")
    public ProprietarioResponse atualizar(@PathVariable Long id, @Valid @RequestBody ProprietarioRequest request) {
        Proprietario proprietario = proprietarioService.buscar(id);
        proprietarioMapper.updateEntity(request, proprietario);
        return proprietarioMapper.toResponse(proprietarioService.salvar(proprietario));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        proprietarioService.excluir(id);
    }
}
