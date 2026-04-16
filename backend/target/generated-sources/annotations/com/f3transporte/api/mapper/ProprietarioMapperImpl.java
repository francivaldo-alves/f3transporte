package com.f3transporte.api.mapper;

import com.f3transporte.api.dto.ProprietarioRequest;
import com.f3transporte.api.dto.ProprietarioResponse;
import com.f3transporte.api.dto.ProprietarioResumoResponse;
import com.f3transporte.domain.model.Proprietario;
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
public class ProprietarioMapperImpl implements ProprietarioMapper {

    @Override
    public ProprietarioResponse toResponse(Proprietario proprietario) {
        if ( proprietario == null ) {
            return null;
        }

        Long id = null;
        String nome = null;
        String email = null;
        String telefone = null;

        id = proprietario.getId();
        nome = proprietario.getNome();
        email = proprietario.getEmail();
        telefone = proprietario.getTelefone();

        ProprietarioResponse proprietarioResponse = new ProprietarioResponse( id, nome, email, telefone );

        return proprietarioResponse;
    }

    @Override
    public ProprietarioResumoResponse toResumoResponse(Proprietario proprietario) {
        if ( proprietario == null ) {
            return null;
        }

        Long id = null;
        String nome = null;

        id = proprietario.getId();
        nome = proprietario.getNome();

        ProprietarioResumoResponse proprietarioResumoResponse = new ProprietarioResumoResponse( id, nome );

        return proprietarioResumoResponse;
    }

    @Override
    public List<ProprietarioResponse> toResponseList(List<Proprietario> proprietarios) {
        if ( proprietarios == null ) {
            return null;
        }

        List<ProprietarioResponse> list = new ArrayList<ProprietarioResponse>( proprietarios.size() );
        for ( Proprietario proprietario : proprietarios ) {
            list.add( toResponse( proprietario ) );
        }

        return list;
    }

    @Override
    public Proprietario toEntity(ProprietarioRequest request) {
        if ( request == null ) {
            return null;
        }

        Proprietario proprietario = new Proprietario();

        proprietario.setNome( request.nome() );
        proprietario.setEmail( request.email() );
        proprietario.setTelefone( request.telefone() );

        return proprietario;
    }

    @Override
    public void updateEntity(ProprietarioRequest request, Proprietario proprietario) {
        if ( request == null ) {
            return;
        }

        proprietario.setNome( request.nome() );
        proprietario.setEmail( request.email() );
        proprietario.setTelefone( request.telefone() );
    }
}
