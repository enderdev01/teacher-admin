import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteClassModalComponent } from './delete-class-modal.component';

describe('DeleteClassModalComponent', () => {
  let component: DeleteClassModalComponent;
  let fixture: ComponentFixture<DeleteClassModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeleteClassModalComponent]
    });
    fixture = TestBed.createComponent(DeleteClassModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
