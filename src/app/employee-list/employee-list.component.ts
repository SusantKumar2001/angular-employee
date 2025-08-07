import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html'
})
export class EmployeeListComponent implements OnInit {
  employeeForm!: FormGroup;

  constructor(private fb: FormBuilder, private employeeService: EmployeeService) {
    console.log('i m constru');
  }

  ngOnInit(): void {
    debugger;
        console.log('i m ngoninit');

    this.employeeForm = this.fb.group({
      employees: this.fb.array([])
      
    });
debugger;
    this.employeeService.getEmployeeList().subscribe(response => {
      const employeesArray = this.employeeForm.get('employees') as FormArray;
      debugger;
      response.data.forEach(emp => {
        employeesArray.push(
          this.fb.group({
            id: [emp.id],
            firstname: [emp.firstname],
            lastname: [emp.lastname],
            emailId: [emp.emailId]
          })
        );
      });
    });
  }

  get employees(): FormArray {
    return this.employeeForm.get('employees') as FormArray;
  }
  
}
