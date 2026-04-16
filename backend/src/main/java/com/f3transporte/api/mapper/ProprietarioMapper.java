package com.f3transporte.api.mapper;

import com.f3transporte.api.dto.ProprietarioRequest;
import com.f3transporte.api.dto.ProprietarioResponse;
import com.f3transporte.api.dto.ProprietarioResumoResponse;
import com.f3transporte.domain.model.Proprietario;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ProprietarioMapper {

    ProprietarioResponse toResponse(Proprietario proprietario);
    
    ProprietarioResumoResponse toResumoResponse(Proprietario proprietario);

    List<ProprietarioResponse> toResponseList(List<Proprietario> proprietarios);

    @Mapping(target = "id", ignore = true)
    Proprietario toEntity(ProprietarioRequest request);

    @Mapping(target = "id", ignore = true)
    void updateEntity(ProprietarioRequest request, @MappingTarget Proprietario proprietario);
}
