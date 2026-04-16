package com.f3transporte.domain.service;

import com.f3transporte.domain.exception.EntidadeNaoEncontradaException;
import com.f3transporte.domain.model.StatusVeiculo;
import com.f3transporte.domain.model.Veiculo;
import com.f3transporte.domain.repository.VeiculoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.List;

@RequiredArgsConstructor
@Service
public class VeiculoService {

    private final VeiculoRepository veiculoRepository;

    public List<Veiculo> listar() {
        return veiculoRepository.findAll();
    }

    public Veiculo buscar(Long id) {
        return veiculoRepository.findById(id)
                .orElseThrow(() -> new EntidadeNaoEncontradaException("Veículo não encontrado"));
    }

    @Transactional
    public Veiculo salvar(Veiculo veiculo) {
        if (veiculo.getId() == null) {
            veiculo.setStatus(StatusVeiculo.REGULAR);
        }
        return veiculoRepository.save(veiculo);
    }

    @Transactional
    public void excluir(Long id) {
        veiculoRepository.deleteById(id);
    }

    @Transactional
    public void apreender(Long id) {
        Veiculo veiculo = buscar(id);
        veiculo.setStatus(StatusVeiculo.APREENDIDO);
        veiculo.setDataApreensao(OffsetDateTime.now());
        veiculoRepository.save(veiculo);
    }

    @Transactional
    public void liberar(Long id) {
        Veiculo veiculo = buscar(id);
        veiculo.setStatus(StatusVeiculo.REGULAR);
        veiculo.setDataApreensao(null);
        veiculoRepository.save(veiculo);
    }
}
