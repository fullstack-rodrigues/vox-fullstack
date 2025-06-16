import { Component, inject } from '@angular/core';
import { FormBuilder, NgControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDivider } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CpfMaskDirective } from '../../services/cpf.directive';
import { Solicitacao } from '../../models/company';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'vox-company-form',
  providers: [provideNativeDateAdapter(), provideNgxMask()],
  imports: [
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatDivider,
    MatDatepickerModule,
    MatButton,
    NgxMaskDirective
  ],
  templateUrl: './company-form.html',
  styleUrl: './company-form.scss'
})
export class CompanyForm {
  fb = inject(FormBuilder);
  snackBarService = inject(MatSnackBar);
  router = inject(Router);

  form = this.fb.group({
    nome: ['', Validators.required],
    cpf: ['', [Validators.required, Validators.minLength(11)]],
    dataNascimento: ['', Validators.required],
    nomeFantasia: ['', Validators.required],
    endereco: ['', Validators.required],
  });

    constructor() {
      this.pathFormValue();
    }

    pathFormValue() {
      const data = history.state['data'] as Solicitacao;
      if(data) {
        this.form.patchValue({
          nome: data.solicitante.ds_responsavel,
          cpf: data.solicitante.nu_cpf,
          dataNascimento: data.solicitante.date_nascimento,
          nomeFantasia: data.empresa.ds_nome_fantasia,
          endereco: data.empresa.endereco.ds_municipio,
        })
      }
    }

  onSubmit() {
    if(this.form.invalid) {
      this.form.markAllAsDirty();
    } else {
      this.snackBarService.open(
        'Solicitação cadastrada com sucesso',
        'Close', {
          duration: 1000,
        }
      )
      setTimeout(() => {
        this.router.navigateByUrl('/home')
      }, 1000)
    }
  }
}
