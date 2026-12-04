import { Component } from '@angular/core';
import { RestService } from 'src/app/services/rest.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  user: any;

  userType = '';

  statistics = [
    {
      title: 'Total Employees',
      value: '--',
      icon: 'bi-people',
      color: 'blue'
    },
    {
      title: 'Total Teams',
      value: '--',
      icon: 'bi-diagram-3',
      color: 'purple'
    },
    {
      title: 'Active Tasks',
      value: '--',
      icon: 'bi-clipboard-check',
      color: 'orange'
    },
    {
      title: 'Completed Tasks',
      value: '--',
      icon: 'bi-check-circle',
      color: 'green'
    }
  ];

  constructor(private auth: RestService) {

    this.user = this.auth.getUser();

    this.userType = this.auth.getUserType() || '';

  }

  get welcomeName(): string {

    return this.userType === 'Admin'
      ? this.user?.username || 'Admin'
      : this.user?.emp_name || 'Employee';

  }
}
