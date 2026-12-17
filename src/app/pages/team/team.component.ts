import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { RestService } from 'src/app/services/rest.service';

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamComponent implements OnInit {

  @Input() team_id: any;

  AllTeams: any[] = [];
  employees: any[] = [];
  TeamMembersData: any[] = [];
  Teamform: FormGroup;

  Teammemberform: FormGroup;

  constructor(private _rest: RestService) {
    this.Teamform = new FormGroup({
      TeamName: new FormControl('', [Validators.required])
    });

    this.Teammemberform = new FormGroup({
      team_id: new FormControl('', [Validators.required]),
      emp_id: new FormControl('', [Validators.required]),
      designation: new FormControl('', [Validators.required])
    })
  }

  ngOnInit(): void {
    this.getteams();
    this.getEmployee();
    this.getAllTeamMembers()
  }

  getEmployee() {
    this._rest.InformationbyteamName().subscribe((data: any) => {
      console.log(data);
      this.employees = data.data;
    }, (err: any) => {
      console.log(err);
    })
  }

  getteams() {
    this._rest.AllTeams().subscribe((data: any) => {
      console.log(data);
      this.AllTeams = data.data
    }, (err: any) => {
      console.log(err);
    });
  }

  AddTeams() {
    this._rest.AddTeams(this.Teamform.value).subscribe((data: any) => {
      this.AllTeams = data.data;
      console.log(data);
      this.getteams();
      this.Teamform.reset;
    }, (err: any) => {
      console.log(err);
    });
  }

  // TeamMember() {
  //   this._rest.AddTeamMembers(this.Teammemberform.value).subscribe((data: any) => {
  //     this.TeamMembersData =  data.data;
  //     console.log(data);
  //   },(err:any)=>{
  //     console.log(err);
  //   });
  // }

  TeamMember() {
    if (this.Teammemberform.invalid) {
      this.Teammemberform.markAllAsTouched();
      return;
    }
    const formData = this.Teammemberform.getRawValue();
    const data = {
      team_id: Number(formData.team_id),
      emp_id: Number(formData.emp_id),
      designation: String(formData.designation)
    };
    console.log('Sending Team Member Data:', data);
    this._rest.AddTeamMembers(data).subscribe({
      next: (res: any) => {
        console.log(res);

        alert(res.message);

        this.Teammemberform.reset();

        this.getAllTeamMembers();
        this.getteams();
      },
      error: (err: any) => {
        console.log('API Error:', err);
        alert(err.error?.message || 'Something went wrong');
      }
    });
  }

  getAllTeamMembers() {
    this._rest.AllteamsMembers().subscribe((data: any) => {
      console.log(data);
      this.TeamMembersData = data.data;
    }, (err: any) => {
      console.log(err);
    });
  }

  findTeamMembers() {
    this._rest.findTeamMembers({ team_id: this.team_id }).subscribe((data: any) => {
      if (data && data.data && data.data.length > 0) {
        console.log(data);
        this.TeamMembersData = data.data;
      } else {
        this.TeamMembersData = []
      }
    }, (err: any) => {
      console.log(err);
    });
  }

}
