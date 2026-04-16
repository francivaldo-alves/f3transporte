package com.f3transporte.api.mapper;

import com.f3transporte.api.dto.AutuacaoRequest;
import com.f3transporte.api.dto.AutuacaoResponse;
import com.f3transporte.domain.model.Autuacao;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-04-15T23:47:39-0300",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class AutuacaoMapperImpl implements AutuacaoMapper {

    @Override
    public AutuacaoResponse toResponse(Autuacao autuacao) {
        if ( autuacao == null ) {
            return null;
        }

        Long id = null;
        String descricao = null;
        BigDecimal valorMulta = null;
        OffsetDateTime dataOcorrencia = null;

        id = autuacao.getId();
        descricao = autuacao.getDescricao();
        valorMulta = autuacao.getValorMulta();
        dataOcorrencia = autuacao.getDataOcorrencia();

        AutuacaoResponse autuacaoResponse = new AutuacaoResponse( id, descricao, valorMulta, dataOcorrencia );

        return autuacaoResponse;
    }

    @Override
    public List<AutuacaoResponse> toResponseList(List<Autuacao> autuacoes) {
        if ( autuacoes == null ) {
            return null;
        }

        List<AutuacaoResponse> list = new ArrayList<AutuacaoResponse>( autuacoes.size() );
        for ( Autuacao autuacao : autuacoes ) {
            list.add( toResponse( autuacao ) );
        }

        return list;
    }

    @Override
    public Autuacao toEntity(AutuacaoRequest request) {
        if ( request == null ) {
            return null;
        }

        Autuacao autuacao = new Autuacao();

        autuacao.setDescricao( request.descricao() );
        autuacao.setValorMulta( request.valorMulta() );

        return autuacao;
    }
}
