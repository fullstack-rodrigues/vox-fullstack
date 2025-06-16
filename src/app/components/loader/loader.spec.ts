import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Loader } from './loader';
import { LoaderService } from './loader.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { signal } from '@angular/core';

describe('Loader', () => {
  let component: Loader;
  let fixture: ComponentFixture<Loader>;
  let loaderServiceMock: jasmine.SpyObj<LoaderService>;;

  beforeEach(async () => {
    loaderServiceMock = jasmine.createSpyObj('LoaderService', ['loading']);

    await TestBed.configureTestingModule({
      imports: [Loader, MatProgressSpinnerModule],
      providers: [
        { provide: LoaderService, useValue: loaderServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Loader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the loader component', () => {
    expect(component).toBeTruthy();
  });

  it('should reflect loading state from LoaderService signal', () => {
    expect(component.loading()).toBeFalsy();

    loaderServiceMock.loading.and.returnValue(true);
    fixture.detectChanges();

    expect(component.loading()).toBe(true);
  });
});
