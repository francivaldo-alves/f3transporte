package com.f3transporte.api.mapper;

import com.f3transporte.api.dto.AutuacaoRequest;
import com.f3transporte.api.dto.AutuacaoResponse;
import com.f3transporte.domain.model.Autuacao;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface AutuacaoMapper {

    AutuacaoResponse toResponse(Autuacao autuacao);

    List<AutuacaoResponse> toResponseList(List<Autuacao> autuacoes);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "dataOcorrencia", ignore = true)
    @Mapping(target = "veiculo", ignore = true)
    Autuacao toEntity(AutuacaoRequest request);
}
