import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {

  employeeList: any[] = [];

  constructor() {
    this.loadEmployees();
  }

  loadEmployees() {
    const data = localStorage.getItem("empData");  // <-- MUST MATCH YOUR DETAILS PAGE
    if (data) {
      this.employeeList = JSON.parse(data);
    }
  }
}

