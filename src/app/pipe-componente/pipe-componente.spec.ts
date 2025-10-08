import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PipeComponente } from './pipe-componente';

describe('PipeComponente', () => {
  let component: PipeComponente;
  let fixture: ComponentFixture<PipeComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PipeComponente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PipeComponente);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
