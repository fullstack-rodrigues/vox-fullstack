import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Login } from './login';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ReactiveFormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;
  let authSpy: jasmine.SpyObj<Auth>;
  let routerSpy: jasmine.SpyObj<Router>;
  let snackBarSpy: jasmine.SpyObj<MatSnackBar>;

  beforeEach(async () => {
    authSpy = jasmine.createSpyObj('Auth', ['login']);
    routerSpy = jasmine.createSpyObj('Router', ['navigateByUrl']);
    snackBarSpy = jasmine.createSpyObj('MatSnackBar', ['open']);

    await TestBed.configureTestingModule({
      imports: [Login, ReactiveFormsModule],
      providers: [
        { provide: Auth, useValue: authSpy },
        { provide: Router, useValue: routerSpy },
        { provide: MatSnackBar, useValue: snackBarSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the login component', () => {
    expect(component).toBeTruthy();
  });

  it('should mark all fields as dirty if form is invalid on submit', async () => {
    spyOn(component.form, 'markAllAsDirty');
    component.form.controls['user'].setValue('');
    component.form.controls['password'].setValue('');
    await component.onSubmit();

    expect(component.form.markAllAsDirty).toHaveBeenCalled();
  });

  it('should call authservice.login and navigate on successful login', async () => {
    component.form.controls['user'].setValue('user');
    component.form.controls['password'].setValue('pass');
    authSpy.login.and.resolveTo();
    routerSpy.navigateByUrl.and.resolveTo(true);

    await component.onSubmit();

    expect(authSpy.login).toHaveBeenCalledWith({ user: 'user', password: 'pass' });
    expect(routerSpy.navigateByUrl).toHaveBeenCalledWith('/home');
  });

  it('should show snackbar on login error', async () => {
    component.form.controls['user'].setValue('user');
    component.form.controls['password'].setValue('pass');
    authSpy.login.and.rejectWith(new Error('Invalid credentials'));

    await component.onSubmit();

    expect(snackBarSpy.open).toHaveBeenCalledWith('Usuário ou senha inválidos', 'Close', { duration: 1000, panelClass: 'error-snackbar' });
  });
});
