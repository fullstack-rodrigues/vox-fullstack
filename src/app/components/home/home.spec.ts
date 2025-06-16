import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Home } from './home';
import { CompaniesService } from '../../services/companies';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of, throwError } from 'rxjs';
import { CompaniesList } from '../companies-list/companies-list';
import { Solicitacao } from '../../models/company';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;
  let companiesServiceSpy: jasmine.SpyObj<CompaniesService>;
  let snackBarSpy: jasmine.SpyObj<MatSnackBar>;

  const mockSolicitacoes: Solicitacao[] = [
    {
      solicitante: {
        ds_responsavel: 'Fulano',
        nu_cpf: '12345678901',
        date_nascimento: '1990-01-01'
      },
      empresa: {
        ds_nome_fantasia: 'Empresa X',
        endereco: {
          ds_municipio: 'Cidade Y'
        }
      }
    } as Solicitacao
  ];

  beforeEach(async () => {
    companiesServiceSpy = jasmine.createSpyObj('CompaniesService', ['getCompanies']);
    snackBarSpy = jasmine.createSpyObj('MatSnackBar', ['open']);

    await TestBed.configureTestingModule({
      imports: [Home, CompaniesList],
      providers: [
        { provide: CompaniesService, useValue: companiesServiceSpy },
        { provide: MatSnackBar, useValue: snackBarSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should call getCompanies and set requests on success', async () => {
    companiesServiceSpy.getCompanies.and.resolveTo(mockSolicitacoes);

    await component.loadCompanies();

    expect(companiesServiceSpy.getCompanies).toHaveBeenCalled();
    expect(component.requests()).toEqual(mockSolicitacoes);
  });

  it('should show snackbar on getCompanies failure', async () => {
    companiesServiceSpy.getCompanies.and.rejectWith(new Error('Erro'));

    await component.loadCompanies();

    expect(companiesServiceSpy.getCompanies).toHaveBeenCalled();
    expect(snackBarSpy.open).toHaveBeenCalledWith('Erro ao carregar empresas', 'Close', { duration: 1000, panelClass: 'error-snackbar' });
  });
});
