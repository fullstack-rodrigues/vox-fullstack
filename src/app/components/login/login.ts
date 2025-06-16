import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Auth } from '../../services/auth';
import { User } from '../../models/user';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'vox-login',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButton
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  fb = inject(FormBuilder);
  authservice = inject(Auth);
  router = inject(Router);
  snackBarService = inject(MatSnackBar);

  form = this.fb.group({
    user: ['', Validators.required],
    password: ['', Validators.required]
  });

  async onSubmit() {
    if(this.form.invalid) {
      this.form.markAllAsDirty();
    } else {
      try {
        await this.authservice.login(this.form.value as User);
        await this.router.navigateByUrl('/home')
      } catch {
        this.snackBarService.open(
        'Usuário ou senha inválidos',
        'Close', {
          duration: 1000,
          panelClass: 'error-snackbar'
        }
      )
      }
    }
  }


}
