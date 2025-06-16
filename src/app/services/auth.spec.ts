import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Auth } from './auth';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { User } from '../models/user';

describe('Auth Service', () => {
  let service: Auth;
  let httpMock: HttpTestingController;
  let routerSpy: { navigateByUrl: jasmine.Spy };
  const mockUser: User = { id: '1', user: 'test'} as User;

  beforeEach(() => {
    routerSpy = jasmine.createSpyObj('Router', ['navigateByUrl']);

    // Mock localStorage
    const store: Record<string, string> = {};
    spyOn(localStorage, 'getItem').and.callFake((key: string) => store[key] ?? null);
    spyOn(localStorage, 'setItem').and.callFake((key: string, value: string) => (store[key] = value));
    spyOn(localStorage, 'removeItem').and.callFake((key: string) => delete store[key]);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [{ provide: Router, useValue: routerSpy }]
    });

    service = TestBed.inject(Auth);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should logout and clear user', () => {
    service.logout();

    expect(localStorage.removeItem).toHaveBeenCalledWith('vox_user');
    expect(service.user()).toBeNull();
    expect(routerSpy.navigateByUrl).toHaveBeenCalledWith('/');
  });

});
