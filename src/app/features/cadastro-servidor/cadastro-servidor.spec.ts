import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CadastroServidor } from './cadastro-servidor';

describe('CadastroServidor', () => {
  let component: CadastroServidor;
  let fixture: ComponentFixture<CadastroServidor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CadastroServidor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CadastroServidor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
