import { Component, CSP_NONCE, OnInit } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { RestService } from 'src/app/services/rest.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  pro: any;

  isadmin: boolean = false;
  user: any;

  Alltasks: any[] = [];

  Totalteam: any[] = [];
  TotalEmployee: any[] = [];
  TotalProject: any[] = [];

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
      color4: 'green',
      icon5: 'bi bi-boxes',
      color5: 'blue',
    },
  ];

  constructor(private auth: RestService) {
    this.user = this.auth.getUser();
    this.userType = this.auth.getUserType() || '';
  }

  Employeedata: any;

  ngOnInit(): void {
    this.AllEmployee();
    this.Allteam();
    this.AllProject();
    this.AllActiveTask();
    this.AllCompletedTask();
    this.getEmployeeTask();
    this.getEmployeeProject();

    const token = localStorage.getItem('token');
    if (token) {
      const decoded: any = jwtDecode(token);

      this.Employeedata = decoded;

      const allowdesignation = ['admin', 'manager', 'hr', 'team lead'];

      const designation = (decoded.designation || '').trim().toLowerCase();

      this.isadmin = allowdesignation.includes(designation);
    }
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
    }, (err: any) => {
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

  getEmployeeTask() {
    this.loading = true;
    this.auth.EmployeeTask().subscribe({
      next: (res: any) => {
        this.Alltasks = res.tasks || [];
        this.loading = false;
        console.log('Employee tasks:', this.Alltasks);
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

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