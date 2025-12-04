import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ServicioDeImagenesService } from './servicio-de-imagenes.service';

describe('ServicioDeImagenesService', () => {
  let service: ServicioDeImagenesService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule] // Importa HttpClientTestingModule aquí
    });
    service = TestBed.inject(ServicioDeImagenesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
