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
  userType: string = '';
  designation: string = '';
  isauthor: boolean = false;
  canManageEmployees: boolean = false;

  isOpen = true;
  menuItems: any[] = [];

  chatCount = 0;

  // private subscription!: Subscription;

  private subscriptions = new Subscription();

  constructor(private auth: RestService, private socket: SocketService, private chatNotification: ChatService) {
    this.userType = this.auth.getUserType() || '';
    this.setMenu();
  }

   ngOnInit() {
// this.socket.connectSocket();
//     // IMPORTANT: Load unread count immediately when sidebar loads
//     this.loadSidebarUnreadCount();
//     // Listen for new messages

// this.subscriptions.add(
//   this.socket.onReceiveMessage().subscribe(() => {
//     this.loadSidebarUnreadCount();
//   })
// );

// // Listen for conversation updates
// this.subscriptions.add(
//   this.socket.onConversationUpdated().subscribe(() => {
//     this.loadSidebarUnreadCount();
//   })
// );
    const token = localStorage.getItem('token');

    if (token) {
      try {
        const decoded: any = jwtDecode(token);

        if (decoded.emp_id !== undefined) {

          this.userType = 'Employee';
          this.isauthor = false;

          this.designation = (decoded.designation || '').trim().toLowerCase();

          const allowdesignation = ['manager', 'hr', 'team lead'];

          this.canManageEmployees = allowdesignation.includes(this.designation);

        }
        else if (decoded.id !== undefined && decoded.username) {

          this.userType = 'Admin';
          this.isauthor = true;
          this.canManageEmployees = true;

        }

      } catch (error) {
        console.error('Token decoding error:', error);
      }
    }

    this.setMenu();

      // 1. Connect socket immediately
  this.socket.connectSocket();

  // 2. Subscribe to unread count
  this.subscriptions.add(
    this.chatNotification.unreadCount$.subscribe(count => {
      this.chatCount = count;
    })
  );

  // 3. Load unread count when dashboard opens
  this.loadSidebarUnreadCount();

  // 4. Update count when a new message arrives
  this.subscriptions.add(
    this.socket.onReceiveMessage().subscribe(() => {
      this.loadSidebarUnreadCount();
    })
  );

  // 5. Update count when conversation changes
  this.subscriptions.add(
    this.socket.onConversationUpdated().subscribe(() => {
      this.loadSidebarUnreadCount();
    })
  );

    // // Subscribe to unread count
    // this.subscriptions = this.chatNotification.unreadCount$
    //   .subscribe(count => {
    //     this.chatCount = count;
    //   });


  }

  // loadSidebarUnreadCount() {
  //   this.socket.getConversations().subscribe({
  //     next: (res: any) => {

  //       const count = res.filter(
  //         (chat: any) => Number(chat.unread_count) > 0
  //       ).length;

  //       this.chatNotification.setUnreadCount(count);

  //       console.log('Initial unread chat count:', count);
  //     },
  //     error: (err) => {
  //       console.error('Error loading unread chat count:', err);
  //     }
  //   });
  // }
loadSidebarUnreadCount(): void {

  this.socket.getConversations().subscribe({

    next: (res: any) => {

      console.log('Sidebar conversations response:', res);

      if (res.success && Array.isArray(res.data)) {

        const count = res.data.filter(
          (chat: any) => Number(chat.unread_count) > 0
        ).length;

        this.chatNotification.setUnreadCount(count);

        console.log('Sidebar unread count:', count);

      } else {
        console.error('Invalid conversations response:', res);
      }

    },

    error: (err) => {
      console.error('Error loading unread count:', err);
    }

  });

}

  ngOnDestroy() {
    this.subscriptions?.unsubscribe();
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
    ];
  }

  toggleSidebar() {
    this.isOpen = !this.isOpen;
  }

  // loadSidebarUnreadCount() {
  //   this.socket.getConversations().subscribe((res: any) => {
  //     const count = res.filter(
  //       (chat: any) => Number(chat.unread_count) > 0
  //     ).length;
  //     this.chatNotification.setUnreadCount(count);
  //   });
  // }

}