import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../services/employee.service';
import { Employee } from '../models/employee';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Employee List</h2>
    <table class="table table-bordered table-striped" *ngIf="employees.length > 0; else noData">
      <thead>
        <tr>
          <th>Id</th><th>Name</th><th>Address</th><th>Salary</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let emp of employees">
          <td>{{ emp.id }}</td>
          <td>{{ emp.name }}</td>
          <td>{{ emp.address }}</td>
          <td>{{ emp.salary }}</td>
        </tr>
      </tbody>
    </table>
    <ng-template #noData><p>No employees found.</p></ng-template>
  `
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];

  constructor(private svc: EmployeeService) {}

  ngOnInit(): void {
    this.svc.getEmployees().subscribe(data => this.employees = data);
  }
}