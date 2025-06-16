import { Component, inject } from '@angular/core';
import { FormBuilder, NgControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDivider } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CpfMaskDirective } from '../../services/cpf.directive';

@Component({
  selector: 'vox-company-form',
  providers: [provideNativeDateAdapter()],
  imports: [
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    MatDivider,
    MatDatepickerModule,
    MatButton,
    CpfMaskDirective
  ],
  templateUrl: './company-form.html',
  styleUrl: './company-form.scss'
})
export class CompanyForm {
  fb = inject(FormBuilder);

  form = this.fb.group({
    nome: [null, Validators.required],
    cpf: [null, [Validators.required, Validators.minLength(14)]],
    dataNascimento: [null, Validators.required],
    nomeFantasia: [null, Validators.required],
    endereco: [null, Validators.required],
  });

  onSubmit() {
    if(this.form.invalid) {
      this.form.markAllAsDirty();
    }
  }
}
