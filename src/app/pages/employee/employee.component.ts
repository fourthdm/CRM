import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { RestService } from 'src/app/services/rest.service';
import { StateService } from 'src/app/services/state.service';

declare var bootstrap: any;

@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent implements OnInit {

  isadmin: boolean = false;

  employeedetails: any = null;
  projectdetails: any[] = [];
  Taskdetails: any[] = [];

  employees: any[] = [];
  employeeForm: FormGroup;

  constructor(private _state: StateService, private rest: RestService, private fb: FormBuilder) {
    this.employeeForm = this.fb.group({
      emp_code: new FormControl('', [Validators.required]),
      emp_name: new FormControl('', [Validators.required]),
      emp_email: new FormControl('', [Validators.required]),
      emp_phone: new FormControl('', [Validators.required]),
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

  // isLoadingEmployee = false;

  viewEmployee(emp: any) {
    this.rest.getemployeebyid(emp.emp_id).subscribe({
      next: (res: any) => {
        console.log('Employee Details:', res);

        if (res.success && res.data && res.data.length > 0) {
          this.employeedetails = res.data[0];

          // Open modal after API response
          const modalElement = document.getElementById('exampleModalempview');

          if (modalElement) {
            const modal = new bootstrap.Modal(modalElement);
            modal.show();
          }
        } else {
          alert('Employee details not found.');
        }
      },
      error: (err: any) => {
        console.error('Employee Details Error:', err);
        alert('Unable to load employee details.');
      }
    });
  }

  viewProject(emp: any) {
    this.rest.getprojectbyid(emp.emp_id).subscribe({
      next: (res: any) => {
        console.log('Employee Details:', res);

        if (res.success && res.data && res.data.length > 0) {
          this.projectdetails = res.data;

          // Open modal after API response
          const modalElement = document.getElementById('exampleModalprojectview');

          if (modalElement) {
            const modal = new bootstrap.Modal(modalElement);
            modal.show();
          }
        } else {
          alert('Project details not found.');
        }
      },
      error: (err: any) => {
        console.error('Projects Details Error:', err);
        alert('Unable to load Assigned project details.');
      }
    });
  }

  viewTask(emp: any) {
    this.rest.getAssigntasks(emp.emp_name).subscribe({
      next: (res: any) => {
        console.log('Employee Details:', res);

        if (res.success && res.data && res.data.length > 0) {
          this.Taskdetails = res.data;

          // Open modal after API response
          const modalElement = document.getElementById('exampleModalTaskview');

          if (modalElement) {
            const modal = new bootstrap.Modal(modalElement);
            modal.show();
          }
        } else {
          alert('Tasks details not found.');
        }
      },
      error: (err: any) => {
        console.error('Task Details Error:', err);
        alert('Unable to load Assigned project details.');
      }
    });
  }


  liked: boolean = false;

  Show() {
    this.liked = !this.liked;
  }

  selectedempId: number = 0;

  adminPassword: string = '';

  deletionReason: string = '';
  openDeleteModal(id: number) {
    this.selectedempId = id;
  }

  DeleteCustomer() {
    if (!this.adminPassword ||
      this.adminPassword.trim() === '') {
      alert('Please enter Admin Password');
      return;
    }
    if (!this.deletionReason ||
      this.deletionReason.trim() === '') {
      alert('Please enter deletion reason');
      return;
    }
    if (this.deletionReason.trim().length < 5) {
      alert('Please enter a valid deletion reason');
      return;
    }
    this.rest.Deleteemployee(
      this.selectedempId,
      this.adminPassword,
      this.deletionReason.trim()
    )
      .subscribe({
        next: (res: any) => {
          alert(res.message);
          if (res.success) {
            this.adminPassword = '';
            this.deletionReason = '';
            this.selectedempId = 0;
            this.getEmployee();
          }
        },
        error: (err) => {
          console.log(err);
          alert(
            err.error?.message ||
            'Something went wrong'
          );
        }
      });
  }
}
