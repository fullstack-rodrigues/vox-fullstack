import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { Auth } from './services/auth';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Loader } from './components/loader/loader';
import { signal } from '@angular/core';
import { LoaderService } from './components/loader/loader.service';
import { of } from 'rxjs';

describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;
  let authServiceMock: jasmine.SpyObj<Auth>

  beforeEach(async () => {
    authServiceMock = jasmine.createSpyObj('Auth', ['isLoggedIn']);
    const activatedRouteStub = {
      params: of({}),
      queryParams: of({}),
      snapshot: {
        paramMap: {
          get: () => null
        },
        queryParamMap: {
          get: () => null
        }
      }
    }

    await TestBed.configureTestingModule({
      imports: [App, RouterOutlet, Header, Loader],
      providers: [
        { provide: Auth, useValue: authServiceMock },
        { provide: ActivatedRoute, useValue: activatedRouteStub }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app component', () => {
    expect(component).toBeTruthy();
  });

  it('should reflect isLoggedIn signal from Auth service', () => {
    expect(component.isLoggedIn()).toBeFalsy();

    authServiceMock.isLoggedIn.and.returnValue(true);
    fixture.detectChanges();

    expect(component.isLoggedIn()).toBe(true);
  });
});
