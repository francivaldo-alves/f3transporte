package com.f3transporte.domain.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Data
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@Entity
@EntityListeners(AuditingEntityListener.class)
public class Autuacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Long id;

    @NotBlank
    @Column(columnDefinition = "TEXT")
    private String descricao;

    @NotNull
    @Column(precision = 10, scale = 2)
    private BigDecimal valorMulta;

    @CreatedDate
    @Column(name = "data_ocorrencia")
    private OffsetDateTime dataOcorrencia;

    @ManyToOne
    @JoinColumn(name = "veiculo_id")
    @NotNull
    private Veiculo veiculo;
}
