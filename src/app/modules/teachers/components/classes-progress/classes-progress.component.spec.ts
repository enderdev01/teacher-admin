import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClassesProgressComponent } from './classes-progress.component';

describe('ClassesProgressComponent', () => {
  let component: ClassesProgressComponent;
  let fixture: ComponentFixture<ClassesProgressComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ClassesProgressComponent]
    });
    fixture = TestBed.createComponent(ClassesProgressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
