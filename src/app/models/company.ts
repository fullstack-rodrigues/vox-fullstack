
export type Solicitacao = {
  solicitante: Solicitante;
  empresa: Empresa;
  id: string;
}

export type Solicitante = {
  ds_responsavel: string;
  nu_cpf: string;
  date_nascimento: string;
}

export type Empresa = {
  ds_nome_fantasia: string;
  endereco: Endereco;
}

export type Endereco = {
  co_cep: number;
  ds_logradouro: string;
  co_numero: string;
  ds_complemento: string;
  ds_bairro: string;
  ds_municipio: string;
  ds_uf: string;
}

export type CompaniesResponse = {
  empresas: Solicitacao[];
}
