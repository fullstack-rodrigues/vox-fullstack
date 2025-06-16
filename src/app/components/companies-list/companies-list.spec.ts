import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CompaniesList } from './companies-list';
import { Router } from '@angular/router';
import { Solicitacao } from '../../models/company';
import { InputSignal, signal } from '@angular/core';

describe('CompaniesList', () => {
  let component: CompaniesList;
  let fixture: ComponentFixture<CompaniesList>;
  let routerSpy: jasmine.SpyObj<Router>;
  const mockRequestsSignal = signal<Solicitacao[]>([
]);

  beforeEach(async () => {
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [CompaniesList],
      providers: [
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CompaniesList);
    component = fixture.componentInstance;

    component.requests = mockRequestsSignal as unknown as InputSignal<Solicitacao[]>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have correct displayedColumns', () => {
    expect(component.displayedColumns).toEqual(['solicitante', 'empresa', 'cpf', 'endereco', 'editar']);
  });

  it('should navigate on onEdit', () => {
    const mockSolicitacao: Solicitacao = {
      solicitante: { ds_responsavel: 'Nome', nu_cpf: '123', date_nascimento: '2020-01-01' },
      empresa: { ds_nome_fantasia: 'Empresa', endereco: { ds_municipio: 'Cidade' } }
    } as any;

    component.onEdit(mockSolicitacao);

    expect(routerSpy.navigate).toHaveBeenCalledWith(['/register'], {
      state: {
        data: mockSolicitacao
      }
    });
  });
});
