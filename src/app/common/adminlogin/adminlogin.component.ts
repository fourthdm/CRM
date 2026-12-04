import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RestService } from 'src/app/services/rest.service';

@Component({
  selector: 'app-adminlogin',
  templateUrl: './adminlogin.component.html',
  styleUrls: ['./adminlogin.component.css']
})
export class AdminloginComponent {

  userType: string = 'Admin';

  loading = false;

  loginForm = this.fb.group({

    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]

  });

  constructor(
    private fb: FormBuilder,
    private auth: RestService,
    private router: Router
  ) { }

  changeUserType(type: string) {

    this.userType = type;

    this.loginForm.reset();

  }

  login() {

    if (this.loginForm.invalid) {

      this.loginForm.markAllAsTouched();
      return;

    }

    this.loading = true;

    const formData = this.loginForm.value;

    const request = this.userType === 'Admin'

      ? this.auth.AdminLogin({
        email: formData.email,
        password: formData.password
      })
      
      : this.auth.EmployeeLogin({
        emp_email: formData.email,
        password: formData.password
      });

    request.subscribe({
      next: (res: any) => {
        this.loading = false;
        if (res.success) {
          this.auth.saveSession(
            res.data,
            this.userType
          );
          this.router.navigate(['/home']);
        } else {
          alert(res.message);
        }
      },
      error: (err) => {
        this.loading = false;
        alert(
          err.error?.message || 'Invalid email or password'
        );
      }
    });
  }
}