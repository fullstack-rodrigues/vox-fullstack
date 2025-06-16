import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDivider } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'vox-company-form',
  providers: [provideNativeDateAdapter()],
  imports: [
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatDivider,
    MatDatepickerModule
  ],
  templateUrl: './company-form.html',
  styleUrl: './company-form.scss'
})
export class CompanyForm {
  fb = inject(FormBuilder);

  form = this.fb.group({
    nome: [null, Validators.required],
    cpf: [null, Validators.required],
    dataNascimento: [null, Validators.required],
    nomeFantasta: [null, Validators.required],
    endereco: [null, Validators.required],
  });
}
