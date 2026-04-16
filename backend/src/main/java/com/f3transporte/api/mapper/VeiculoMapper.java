package com.f3transporte.api.mapper;

import com.f3transporte.api.dto.VeiculoAtualizarRequest;
import com.f3transporte.api.dto.VeiculoRequest;
import com.f3transporte.api.dto.VeiculoResponse;
import com.f3transporte.domain.model.Veiculo;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;

@Mapper(componentModel = "spring", uses = {ProprietarioMapper.class})
public interface VeiculoMapper {

    VeiculoResponse toResponse(Veiculo veiculo);

    List<VeiculoResponse> toResponseList(List<Veiculo> veiculos);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "status", ignore = true)
    @Mapping(target = "dataCadastro", ignore = true)
    @Mapping(target = "dataApreensao", ignore = true)
    @Mapping(target = "proprietario", ignore = true) // Handled in service/controller
    Veiculo toEntity(VeiculoRequest request);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "dataCadastro", ignore = true)
    @Mapping(target = "dataApreensao", ignore = true)
    @Mapping(target = "proprietario", ignore = true) // Handled in service/controller
    void updateEntity(VeiculoAtualizarRequest request, @MappingTarget Veiculo veiculo);
}
