import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { Subscription } from 'rxjs';
import { ChatService } from 'src/app/services/chat.service';
import { RestService } from 'src/app/services/rest.service';
import { SocketService } from 'src/app/services/socket.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {

  // isauthor = true;
  // userType = '';
  // designation = '';

  userType: string = '';
  designation: string = '';
  isauthor: boolean = false;
  canManageEmployees: boolean = false;

  isOpen = true;
  menuItems: any[] = [];

  chatCount = 0;

  private subscription!: Subscription;

  constructor(
    private auth: RestService, private socket: SocketService, private chatNotification: ChatService
  ) {
    this.userType = this.auth.getUserType() || '';
    this.setMenu();
  }

  ngOnInit() {

    const token = localStorage.getItem('token');

    if (token) {

      try {

        const decoded: any = jwtDecode(token);

        console.log('Decoded JWT:', decoded);

        if (decoded.emp_id !== undefined) {

          this.userType = 'Employee';
          this.isauthor = false;

          this.designation = (decoded.designation || '').trim().toLowerCase();
          const allowdesignation = ['Manager', 'HR', 'Team Lead'];

          this.canManageEmployees = allowdesignation.includes(this.designation);

        }
        else if (
          decoded.id !== undefined &&
          decoded.username
        ) {
          this.userType = 'Admin';
          this.isauthor = true;
          this.canManageEmployees = true;

        }

      } catch (error) {

        console.error('Token decoding error:', error);
        
        this.isauthor = false;
        this.userType = '';
        this.canManageEmployees = false;

      }

    }

    this.setMenu();

    // this.subscription = this.chatNotification.unreadCount$
    //   .subscribe(count => {
    //     console.log('Sidebar received count:', count);
    //     this.chatCount = count;
    //   });

    // const token = localStorage.getItem('token')
    // if (token) {
    //   const decoded: any = jwtDecode('token')
    //   if (decoded.designation = decoded.designation.includes('Manager')) {
    //     this.isauthor = true;
    //   } else {
    //     this.isauthor = false;
    //   }
    // }
    // this.setMenu();

  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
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
        show: this.canManageEmployees     
      },

      {
        name: 'Team Management',
        icon: 'bi-diagram-3',
        route: '/home/team',
        show: this.isauthor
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
        show: this.isauthor
      }

      // {
      //   name: 'Dashboard',
      //   icon: 'bi-grid-1x2',
      //   route: '/home/dashboard',
      //   show: true
      // },

      // {
      //   name: 'Employee Management',
      //   icon: 'bi-people',
      //   route: '/home/employee',
      //   show: this.isauthor
      // },

      // {
      //   name: 'Team Management',
      //   icon: 'bi-diagram-3',
      //   route: '/home/team',
      //   show: true
      // },

      // {
      //   name: 'Task Management',
      //   icon: 'bi-clipboard-check',
      //   route: '/home/tasks',
      //   show: true
      // },

      // {
      //   name: 'Project Management',
      //   icon: 'bi-clipboard-check',
      //   route: '/home/project',
      //   show: true
      // },

      // {
      //   name: 'Live Chat',
      //   icon: 'bi-chat-dots',
      //   route: '/home/chat',
      //   show: true
      // },

      // {
      //   name: 'Roles & Permissions',
      //   icon: 'bi-shield-lock',
      //   route: '/home/roles',
      //   show: this.userType === 'Admin'
      // },

      // {
      //   name: 'Reports',
      //   icon: 'bi-bar-chart',
      //   route: '/home/reports',
      //   show: true
      // }

    ];

  }

  toggleSidebar() {
    this.isOpen = !this.isOpen;
  }

  loadSidebarUnreadCount() {

    this.socket.getConversations().subscribe((res: any) => {

      const count = res.filter(
        (chat: any) => Number(chat.unread_count) > 0
      ).length;

      this.chatNotification.setUnreadCount(count);

    });
  }
}