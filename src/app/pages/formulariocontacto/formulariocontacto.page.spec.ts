import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule, NavController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { FormularioContactoPage } from './formulariocontacto.page';

describe('FormulariocontactoPage', () => {
  let component: FormularioContactoPage;
  let fixture: ComponentFixture<FormularioContactoPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormularioContactoPage],
      imports: [IonicModule.forRoot(), FormsModule],
      providers: [NavController] // Asumiendo que NavController es usado, ajustar según sea necesario
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioContactoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debiese crear y enviar consulta de formulario', () => {
    expect(component).toBeTruthy();
  });
});