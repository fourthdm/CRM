import { Component } from '@angular/core';
import { RestService } from 'src/app/services/rest.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
 user: any;

  userType = '';

  constructor(private auth: RestService ) {

    this.user = this.auth.getUser();

    this.userType = this.auth.getUserType() || '';

  }

  get userName(): string {

    if (this.userType === 'Admin') {
      return this.user?.username || 'Admin';
    }

    return this.user?.emp_name || 'Employee';

  }

  logout() {
    this.auth.logout();
  }
}
