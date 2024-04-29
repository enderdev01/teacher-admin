import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancelSuscriptionComponent } from './cancel-suscription.component';

describe('CancelSuscriptionComponent', () => {
  let component: CancelSuscriptionComponent;
  let fixture: ComponentFixture<CancelSuscriptionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CancelSuscriptionComponent]
    });
    fixture = TestBed.createComponent(CancelSuscriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
