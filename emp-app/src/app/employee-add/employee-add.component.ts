import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../services/employee.service';
import { Employee } from '../models/employee';

@Component({
  selector: 'app-employee-add',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Add Employee</h2>
    <form (ngSubmit)="onSubmit()" #empForm="ngForm">
      <div class="mb-3">
        <label>Name:</label>
        <input type="text" [(ngModel)]="model.name" name="name" class="form-control" required>
      </div>
      <div class="mb-3">
        <label>Address:</label>
        <input type="text" [(ngModel)]="model.address" name="address" class="form-control" required>
      </div>
      <div class="mb-3">
        <label>Salary:</label>
        <input type="number" [(ngModel)]="model.salary" name="salary" class="form-control" required>
      </div>
      <button type="submit" class="btn btn-primary" [disabled]="empForm.invalid">Add</button>
    </form>
  `
})
export class EmployeeAddComponent {
  model: Employee = { name: '', address: '', salary: 0 };

  constructor(private svc: EmployeeService) {}

  onSubmit(): void {
    this.svc.addEmployee(this.model).subscribe(() => {
      alert('Employee added successfully!');
      this.model = { name: '', address: '', salary: 0 };
    });
  }
}