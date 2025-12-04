import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BlocknotasPage } from './blocknotas.page';

describe('BlocknotasPage', () => {
  let component: BlocknotasPage;
  let fixture: ComponentFixture<BlocknotasPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BlocknotasPage ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BlocknotasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debiese crear', () => {
    expect(component).toBeTruthy();
  });

  it('debiese guardar una nota nueva', () => {
    const initialNoteCount = component.notes.length;
    component.noteTitle = 'titulo nota test';
    component.noteBody = 'cuerpo nota test';
    component.saveNote();
    fixture.detectChanges();

    expect(component.notes.length).toBeGreaterThan(initialNoteCount);
    expect(component.notes[0].title).toEqual('titulo nota test');
    expect(component.notes[0].body).toEqual('cuerpo nota test');
  });
});