import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeAddComponent } from './employee-add/employee-add.component';
import { EmployeeListComponent } from './employee-list/employee-list.component';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,EmployeeAddComponent,EmployeeListComponent],
   template: `
    <div class="container mt-4">
      <h1 class="mb-4">Employee Management</h1>
      <app-employee-add></app-employee-add>
      <hr>
      <app-employee-list></app-employee-list>
    </div>
  `
})
export class App {}
