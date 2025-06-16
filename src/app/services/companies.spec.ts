import { TestBed } from '@angular/core/testing';
import { CompaniesService } from './companies';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { environment } from '../../environments/environment';
import { CompaniesResponse, Solicitacao } from '../models/company';

describe('CompaniesService', () => {
  let service: CompaniesService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CompaniesService]
    });

    service = TestBed.inject(CompaniesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch companies and return empresas array', async () => {
    const mockResponse: CompaniesResponse = {
      empresas: [
        {
          solicitante: { ds_responsavel: 'Fulano', nu_cpf: '12345678900', date_nascimento: '1990-01-01' },
          empresa: { ds_nome_fantasia: 'Empresa X', endereco: { ds_municipio: 'Cidade Y' } }
        } as Solicitacao
      ]
    };

    const promise = service.getCompanies();

    const req = httpMock.expectOne(`${environment.apiRoot}/companies`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);

    const result = await promise;
    expect(result.length).toBe(1);
    expect(result[0].empresa.ds_nome_fantasia).toBe('Empresa X');
  });
});
