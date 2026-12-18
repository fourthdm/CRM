import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { RestService } from 'src/app/services/rest.service';
import { StateService } from 'src/app/services/state.service';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent implements OnInit {

  isadmin: boolean = false;

  employees: any[] = [];
  employeeForm: FormGroup;

  constructor(private _state: StateService, private rest: RestService, private fb: FormBuilder) {
    this.employeeForm = this.fb.group({
      emp_code: new FormControl('', [Validators.required]),
      emp_name: new FormControl('', [Validators.required]),
      emp_email: new FormControl('', [Validators.required]),
      designation: new FormControl('', [Validators.required]),
      address: new FormControl('', [Validators.required]),
      status: new FormControl('', [Validators.required]),
      userlevel_id: this.fb.array([], [Validators.required]),
    });
  }

  ngOnInit(): void {
    this.getEmployee();
  }

  Newemplyeeadd() {
    this.rest.Addemployeebyteam(this.employeeForm.value).subscribe((data: any) => {
      console.log(data);
      this.employees = data.data;
      this.getEmployee();
      this.employeeForm.reset();
    })
  }

  getEmployee() {
    this.rest.InformationbyteamName().subscribe((data: any) => {
      console.log(data);
      this.employees = data.data;
    }, (err: any) => {
      console.log(err);
    })
  }


}
