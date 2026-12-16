import { Component } from '@angular/core';
import { RestService } from 'src/app/services/rest.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {

  isOpen = true;

  userType = '';

  menuItems: any[] = [];

  constructor(private auth: RestService) {

    this.userType = this.auth.getUserType() || '';

    this.setMenu();

  }

  setMenu() {

    this.menuItems = [

      {
        name: 'Dashboard',
        icon: 'bi-grid-1x2',
        route: '/home/dashboard',
        show: true
      },

      {
        name: 'Employee Management',
        icon: 'bi-people',
        route: '/home/employee',
        show: true
      },

      {
        name: 'Team Management',
        icon: 'bi-diagram-3',
        route: '/home/team',
        show: true
      },

      {
        name: 'Task Management',
        icon: 'bi-clipboard-check',
        route: '/home/tasks',
        show: true
      },

      {
        name: 'Project Management',
        icon: 'bi-clipboard-check',
        route: '/home/project',
        show: true
      },

      {
        name: 'Live Chat',
        icon: 'bi-chat-dots',
        route: '/home/chat',
        show: true
      },

      {
        name: 'Roles & Permissions',
        icon: 'bi-shield-lock',
        route: '/home/roles',
        show: this.userType === 'Admin'
      },

      {
        name: 'Reports',
        icon: 'bi-bar-chart',
        route: '/home/reports',
        show: true
      }

    ];

  }

  toggleSidebar() {
    this.isOpen = !this.isOpen;
  }

}
