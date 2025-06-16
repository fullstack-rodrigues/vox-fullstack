import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CompanyForm } from './company-form';
import { ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDividerModule } from '@angular/material/divider';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonModule } from '@angular/material/button';
import { NgxMaskDirective } from 'ngx-mask';
import { Solicitacao } from '../../models/company';

describe('CompanyForm', () => {
  let component: CompanyForm;
  let fixture: ComponentFixture<CompanyForm>;
  let snackBarSpy: jasmine.SpyObj<MatSnackBar>;

  const mockSolicitacao: Solicitacao = {
    solicitante: {
      ds_responsavel: 'Maria Souza',
      nu_cpf: '12345678901',
      date_nascimento: '1990-12-01'
    },
    empresa: {
      ds_nome_fantasia: 'Empresa X',
      endereco: {
        ds_municipio: 'São Paulo'
      }
    }
  } as Solicitacao;

  beforeEach(async () => {
    snackBarSpy = jasmine.createSpyObj('MatSnackBar', ['open']);

    spyOnProperty(history, 'state').and.returnValue({ data: mockSolicitacao });

    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatDividerModule,
        MatDatepickerModule,
        MatButtonModule,
        CompanyForm,
        NgxMaskDirective
      ],
      providers: [
        { provide: MatSnackBar, useValue: snackBarSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CompanyForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should patch the form with history.state data', () => {
    expect(component.form.value).toEqual({
      nome: mockSolicitacao.solicitante.ds_responsavel,
      cpf: mockSolicitacao.solicitante.nu_cpf,
      dataNascimento: mockSolicitacao.solicitante.date_nascimento,
      nomeFantasia: mockSolicitacao.empresa.ds_nome_fantasia,
      endereco: mockSolicitacao.empresa.endereco.ds_municipio
    });
  });

  it('should mark form as dirty and not submit if invalid', () => {
    component.form.controls['cpf'].setValue('');
    component.onSubmit();
    expect(component.form.invalid).toBeTrue();
    expect(snackBarSpy.open).not.toHaveBeenCalled();
  });

  it('should submit if form is valid and show snackbar', () => {
    component.form.setValue({
      nome: 'João',
      cpf: '12345678901',
      dataNascimento: '1990-01-01',
      nomeFantasia: 'Empresa Y',
      endereco: 'Rua Teste'
    });

    component.onSubmit();

    expect(component.form.valid).toBeTrue();
    expect(snackBarSpy.open).toHaveBeenCalledWith(
      'Solicitação cadastrada com sucesso',
      'Close',
      { duration: 1000 }
    );
  });
});
