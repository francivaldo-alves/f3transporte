package com.f3transporte.domain.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.OffsetDateTime;

@Data
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@Entity
@EntityListeners(AuditingEntityListener.class)
public class Veiculo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Long id;

    @NotBlank
    @Column(length = 20)
    private String marca;

    @NotBlank
    @Column(length = 20)
    private String modelo;

    @NotBlank
    @Column(length = 7)
    private String placa;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private StatusVeiculo status;

    @CreatedDate
    @Column(name = "data_cadastro")
    private OffsetDateTime dataCadastro;

    @Column(name = "data_apreensao")
    private OffsetDateTime dataApreensao;

    @ManyToOne
    @JoinColumn(name = "proprietario_id")
    @NotNull
    private Proprietario proprietario;
}
