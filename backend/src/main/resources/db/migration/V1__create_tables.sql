CREATE TABLE IF NOT EXISTS proprietario (
    id bigserial NOT NULL,
    nome varchar(60) NOT NULL,
    email varchar(255) NOT NULL,
    fone varchar(20) NOT NULL,
    CONSTRAINT proprietario_pkey PRIMARY KEY (id),
    CONSTRAINT uk_proprietario UNIQUE (email)
);

CREATE TABLE IF NOT EXISTS veiculo (
    id bigserial NOT NULL,
    proprietario_id int8 NOT NULL,
    marca varchar(20) NOT NULL,
    modelo varchar(20) NOT NULL,
    placa varchar(7) NOT NULL,
    status varchar(20) NOT NULL,
    data_cadastro timestamptz NOT NULL,
    data_apreensao timestamptz,
    CONSTRAINT veiculo_pkey PRIMARY KEY (id),
    CONSTRAINT fk_veiculo_proprietario FOREIGN KEY (proprietario_id) REFERENCES proprietario(id)
);

CREATE TABLE IF NOT EXISTS autuacao (
    id bigserial NOT NULL,
    veiculo_id int8 NOT NULL,
    descricao text NOT NULL,
    valor_multa numeric(10, 2) NOT NULL,
    data_ocorrencia timestamptz NOT NULL,
    CONSTRAINT autuacao_pkey PRIMARY KEY (id),
    CONSTRAINT fk_autuacao_veiculo FOREIGN KEY (veiculo_id) REFERENCES veiculo(id)
);

CREATE INDEX IF NOT EXISTS idx_autuacao_veiculo_id ON autuacao USING btree (veiculo_id);
