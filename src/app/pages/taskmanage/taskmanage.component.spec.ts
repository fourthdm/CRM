import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskmanageComponent } from './taskmanage.component';

describe('TaskmanageComponent', () => {
  let component: TaskmanageComponent;
  let fixture: ComponentFixture<TaskmanageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TaskmanageComponent]
    });
    fixture = TestBed.createComponent(TaskmanageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
