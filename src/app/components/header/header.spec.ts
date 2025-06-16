import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Header } from './header';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Auth } from '../../services/auth';
import { of } from 'rxjs';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;
  let authSpy: jasmine.SpyObj<Auth>;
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
  };

  beforeEach(async () => {
    authSpy = jasmine.createSpyObj('Auth', ['logout']);


    await TestBed.configureTestingModule({
      imports: [
        MatToolbarModule,
        MatButtonModule,
        MatIconModule,
        RouterModule,
        Header
      ],
      providers: [
        { provide: Auth, useValue: authSpy },
        { provide: ActivatedRoute, useValue: activatedRouteStub }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    TestBed.inject(Auth)
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });
});
