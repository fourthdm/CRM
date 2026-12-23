import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { RestService } from 'src/app/services/rest.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  Employeedata: any;
  user: any;
  userType = '';

  constructor(private auth: RestService, private _router: Router) {

    const token = localStorage.getItem('token');
    if (token) {
      this.Employeedata = jwtDecode(token);
    }

    // this.user = this.auth.getUser();
    // this.userType = this.auth.getUserType() || '';
  }

  get userName(): string {

    if (this.userType === 'Admin') {
      return this.user?.username || 'Admin';
    }
    return this.user?.emp_name || 'Employee';
  }

  logout() {
    localStorage.removeItem('token');
    this._router.navigate(['/login'])
  }
}
