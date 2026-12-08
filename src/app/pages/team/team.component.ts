import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { RestService } from 'src/app/services/rest.service';

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamComponent implements OnInit {

  AllTeams: any[] = [];

  Teamform: FormGroup;

  constructor(private _rest: RestService) {
    this.Teamform = new FormGroup({
      TeamName: new FormControl('', [Validators.required])
    })
  }

  ngOnInit(): void {
    this.getteams();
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

}
