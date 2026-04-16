package com.f3transporte.api.mapper;

import com.f3transporte.api.dto.ProprietarioResumoResponse;
import com.f3transporte.api.dto.VeiculoAtualizarRequest;
import com.f3transporte.api.dto.VeiculoRequest;
import com.f3transporte.api.dto.VeiculoResponse;
import com.f3transporte.domain.model.StatusVeiculo;
import com.f3transporte.domain.model.Veiculo;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-04-15T23:47:39-0300",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class VeiculoMapperImpl implements VeiculoMapper {

    @Autowired
    private ProprietarioMapper proprietarioMapper;

    @Override
    public VeiculoResponse toResponse(Veiculo veiculo) {
        if ( veiculo == null ) {
            return null;
        }

        Long id = null;
        String marca = null;
        String modelo = null;
        String placa = null;
        StatusVeiculo status = null;
        OffsetDateTime dataCadastro = null;
        OffsetDateTime dataApreensao = null;
        ProprietarioResumoResponse proprietario = null;

        id = veiculo.getId();
        marca = veiculo.getMarca();
        modelo = veiculo.getModelo();
        placa = veiculo.getPlaca();
        status = veiculo.getStatus();
        dataCadastro = veiculo.getDataCadastro();
        dataApreensao = veiculo.getDataApreensao();
        proprietario = proprietarioMapper.toResumoResponse( veiculo.getProprietario() );

        VeiculoResponse veiculoResponse = new VeiculoResponse( id, marca, modelo, placa, status, dataCadastro, dataApreensao, proprietario );

        return veiculoResponse;
    }

    @Override
    public List<VeiculoResponse> toResponseList(List<Veiculo> veiculos) {
        if ( veiculos == null ) {
            return null;
        }

        List<VeiculoResponse> list = new ArrayList<VeiculoResponse>( veiculos.size() );
        for ( Veiculo veiculo : veiculos ) {
            list.add( toResponse( veiculo ) );
        }

        return list;
    }

    @Override
    public Veiculo toEntity(VeiculoRequest request) {
        if ( request == null ) {
            return null;
        }

        Veiculo veiculo = new Veiculo();

        veiculo.setMarca( request.marca() );
        veiculo.setModelo( request.modelo() );
        veiculo.setPlaca( request.placa() );

        return veiculo;
    }

    @Override
    public void updateEntity(VeiculoAtualizarRequest request, Veiculo veiculo) {
        if ( request == null ) {
            return;
        }

        veiculo.setMarca( request.marca() );
        veiculo.setModelo( request.modelo() );
        veiculo.setPlaca( request.placa() );
        veiculo.setStatus( request.status() );
    }
}
