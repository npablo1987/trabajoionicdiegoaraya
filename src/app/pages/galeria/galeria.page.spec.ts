import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { GaleriaPage } from './galeria.page';
import { ServicioDeImagenesService } from '../../services/servicio-de-imagenes.service'; 
import { of } from 'rxjs';

describe('GaleriaPage', () => {
  let component: GaleriaPage;
  let fixture: ComponentFixture<GaleriaPage>;
  let loadingControllerMock: Partial<LoadingController>;
  let toastControllerMock: Partial<ToastController>;

  beforeEach(async() => {
    loadingControllerMock = {
      create: jasmine.createSpy('create').and.returnValue(Promise.resolve({
        present: jasmine.createSpy('present').and.returnValue(Promise.resolve()),
        dismiss: jasmine.createSpy('dismiss').and.returnValue(Promise.resolve()),
      })),
    };

    toastControllerMock = {
      create: jasmine.createSpy('create').and.returnValue(Promise.resolve({
        present: jasmine.createSpy('present').and.returnValue(Promise.resolve()),
      })),
    };

    await TestBed.configureTestingModule({
      declarations: [ GaleriaPage ],
      imports: [IonicModule.forRoot()],
      providers: [
        { provide: LoadingController, useValue: loadingControllerMock },
        { provide: ToastController, useValue: toastControllerMock },
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GaleriaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

 
});