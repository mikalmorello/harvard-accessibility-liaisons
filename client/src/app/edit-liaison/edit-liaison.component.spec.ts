import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditLiaisonComponent } from './edit-liaison.component';

describe('EditLiaisonComponent', () => {
  let component: EditLiaisonComponent;
  let fixture: ComponentFixture<EditLiaisonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditLiaisonComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditLiaisonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
