package com.f3transporte.domain.service;

import com.f3transporte.domain.model.Autuacao;
import com.f3transporte.domain.model.Veiculo;
import com.f3transporte.domain.repository.AutuacaoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@RequiredArgsConstructor
@Service
public class AutuacaoService {

    private final AutuacaoRepository autuacaoRepository;
    private final VeiculoService veiculoService;

    public List<Autuacao> listarPorVeiculo(Long veiculoId) {
        return autuacaoRepository.findByVeiculoId(veiculoId);
    }

    @Transactional
    public Autuacao registrar(Long veiculoId, Autuacao autuacao) {
        Veiculo veiculo = veiculoService.buscar(veiculoId);
        autuacao.setVeiculo(veiculo);
        return autuacaoRepository.save(autuacao);
    }
}
