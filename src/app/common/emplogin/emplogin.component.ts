import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { RestService } from 'src/app/services/rest.service';
import { StateService } from 'src/app/services/state.service';

@Component({
  selector: 'app-emplogin',
  templateUrl: './emplogin.component.html',
  styleUrls: ['./emplogin.component.css']
})
export class EmploginComponent implements OnInit {

  liked: boolean = false;
  Loginform: FormGroup;

  constructor(private _rest: RestService, private _router: Router, private _state: StateService, private _toastr: ToastrService) {
    this.Loginform = new FormGroup({
      emp_email: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required])
    });
  }

  ngOnInit() {

  }

  Show() {
    this.liked = !this.liked;
  }

  login() {
    if (this.Loginform.invalid) {
      this._toastr.warning('Please enter emp_email and Password');
      return;
    }

    this._rest.Login(this.Loginform.value).subscribe({
      next: (data: any) => {
        if (data.success) {
          localStorage.setItem('token', data.data);
          this._state.token = data.data;
          this._state.decodedToken();
          this._toastr.success(
            'Login Successfully',
            'Success'
          );
          this._router.navigate(['/home']);
        } else {
          this._toastr.error(data.message, 'Error');
        }
      },

      error: (err: any) => {
        console.log(err);
        this._toastr.error(
          err.error?.message || 'Invalid emp_email or Password',
          'Login Failed'
        );
      }
    });

  }
}
