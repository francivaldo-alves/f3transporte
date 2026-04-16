package com.f3transporte.domain.service;

import com.f3transporte.domain.exception.EntidadeNaoEncontradaException;
import com.f3transporte.domain.exception.NegocioException;
import com.f3transporte.domain.model.Proprietario;
import com.f3transporte.domain.repository.ProprietarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@RequiredArgsConstructor
@Service
public class ProprietarioService {

    private final ProprietarioRepository proprietarioRepository;

    public List<Proprietario> listar() {
        return proprietarioRepository.findAll();
    }

    public Proprietario buscar(Long id) {
        return proprietarioRepository.findById(id)
                .orElseThrow(() -> new EntidadeNaoEncontradaException("Proprietário não encontrado"));
    }

    @Transactional
    public Proprietario salvar(Proprietario proprietario) {
        boolean emailEmUso = proprietarioRepository.findByEmail(proprietario.getEmail())
                .stream()
                .anyMatch(p -> !p.equals(proprietario));

        if (emailEmUso) {
            throw new NegocioException("Já existe um proprietário cadastrado com este e-mail");
        }

        return proprietarioRepository.save(proprietario);
    }

    @Transactional
    public void excluir(Long id) {
        proprietarioRepository.deleteById(id);
    }
}
