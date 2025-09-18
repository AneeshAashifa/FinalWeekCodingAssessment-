import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeListComponent } from './employee-list.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { EmployeeService } from '../services/employee.service';
import { of } from 'rxjs';
import { Employee } from '../models/employee';

describe('EmployeeListComponent (Simple Tests)', () => {
  let component: EmployeeListComponent;
  let fixture: ComponentFixture<EmployeeListComponent>;
  let mockService: jasmine.SpyObj<EmployeeService>;

  beforeEach(async () => {
    mockService = jasmine.createSpyObj('EmployeeService', ['getEmployees']);
    mockService.getEmployees.and.returnValue(of([])); 

    await TestBed.configureTestingModule({
      imports: [EmployeeListComponent, HttpClientTestingModule],
      providers: [{ provide: EmployeeService, useValue: mockService }]
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty employees array by default', () => {
    expect(component.employees.length).toBe(0);
  });
});