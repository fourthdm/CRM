import { Component, CSP_NONCE, OnInit } from '@angular/core';
import { RestService } from 'src/app/services/rest.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  user: any;

  Totalteam: any[] = [];
  TotalEmployee: any[] = [];
  TotalProject : any[]=[];

  TotalActiveTask: any[] = [];
  TotalCompleteTask: any[] = [];

  userType = '';

  statistics = [
    {
      title: 'Total Employees',
      value: '--',
      icon: 'bi-people',
      color: 'blue',
      icon2: 'bi-diagram-3',
      color2: 'purple',
      icon3: 'bi-clipboard-check',
      color3: 'orange',
      icon4: 'bi-check-circle',
      color4: 'green'
    },
    // {
    //   title: 'Total Teams',
    //   value: '--',
    //   icon: 'bi-diagram-3',
    //   color: 'purple'
    // },
    // {
    //   title: 'Active Tasks',
    //   value: '--',
    //   icon: 'bi-clipboard-check',
    //   color: 'orange'
    // },
    // {
    //   title: 'Completed Tasks',
    //   value: '--',
    //   icon: 'bi-check-circle',
    //   color: 'green'
    // }
  ];

  constructor(private auth: RestService) {
    this.user = this.auth.getUser();
    this.userType = this.auth.getUserType() || '';
  }

  ngOnInit(): void {
    this.AllEmployee();
    this.Allteam();
    this.AllProject();
    this.AllActiveTask();
    this.AllCompletedTask();
    this.getEmployeeProject();
  }

  get welcomeName(): string {
    return this.userType === 'Admin'
      ? this.user?.username || 'Admin'
      : this.user?.emp_name || 'Employee';
  }

  Allteam() {
    this.auth.Totalteam().subscribe((data: any) => {
      this.Totalteam = data.data;
      console.log(data);
    }, (err: any) => {
      console.log(err);
    });
  }

  AllEmployee() {
    this.auth.TotalEmployee().subscribe((data: any) => {
      this.TotalEmployee = data.data;
      console.log(data);
    }, (err: any) => {
      console.log(err);
    });
  }

  AllProject() {
    this.auth.TotalProjects().subscribe((data: any) => {
      this.TotalProject = data.data;
      console.log(data);
    },(err:any)=>{
      console.log(err);
    });
  }

  AllCompletedTask() {
    this.auth.TotalCompleteTask().subscribe((data: any) => {
      this.TotalCompleteTask = data.data;
      console.log(data);
    }, (err: any) => {
      console.log(err);
    });
  }

  AllActiveTask() {
    this.auth.TotalActiveTask().subscribe((data: any) => {
      this.TotalActiveTask = data.data;
      console.log(data);
    }, (err: any) => {
      console.log(err);
    });
  }


  projects: any[] = [];
  loading = false;

  statuses = [
    'Active',
    'In Progress',
    'Completed',
    'On Hold'
  ];

  // getEmployeeProject() {
  //   this.loading = true;

  //   this.auth.EmployeeProject().subscribe({
  //     next: (res: any) => {
  //       this.projects = res.projects || [];
  //       this.loading = false;

  //       console.log('Employee projects:', this.projects);
  //     },
  //     error: (err) => {
  //       console.error(err);
  //       this.loading = false;
  //     }
  //   });
  // }
  getEmployeeProject() {
    this.auth.EmployeeProject().subscribe({
      next: (response: any) => {
        console.log('Employee Projects:', response);

        if (response.success) {
          this.projects = response.data || [];
        } else {
          this.projects = [];
        }
      },
      error: (err: any) => {
        console.error('Employee Projects Error:', err);
        this.projects = [];
      }
    });
  }

}