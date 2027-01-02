import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { RestService } from 'src/app/services/rest.service';

declare var bootstrap: any;

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamComponent implements OnInit {
  employeedetails: any = null;
  AllTeams: any[] = [];
  employees: any[] = [];
  TeamMembersData: any[] = [];

  designationGroups: any[] = [];

  team_id: any = '';

  Teamform: FormGroup;
  Teammemberform: FormGroup;

  constructor(private _rest: RestService) {
    this.Teamform = new FormGroup({
      TeamName: new FormControl('', Validators.required)
    });

    this.Teammemberform = new FormGroup({
      team_id: new FormControl('', Validators.required),
      emp_id: new FormControl('', Validators.required),
      designation: new FormControl('', Validators.required)
    });
  }

  ngOnInit(): void {
    this.getteams();
    this.getEmployee();
    this.getAllTeamMembers();
  }

  getEmployee() {
    this._rest.InformationbyteamName().subscribe({
      next: (res: any) => {
        this.employees = res.data || [];
      },
      error: (err: any) => console.error(err)
    });
  }

  getteams() {
    this._rest.AllTeams().subscribe({
      next: (res: any) => {
        this.AllTeams = res.data || [];
      },
      error: (err: any) => console.error(err)
    });
  }

  // getAllTeamMembers() {
  //   this.team_id = '';

  //   this._rest.AllteamsMembers().subscribe({
  //     next: (res: any) => {
  //       this.TeamMembersData = res.data || [];
  //       this.groupMembersByDesignation();
  //     },
  //     error: (err: any) => console.error(err)
  //   });
  // }

  // findTeamMembers() {
  //   if (!this.team_id) {
  //     alert('Please select a team.');
  //     return;
  //   }

  //   this._rest.findTeamMembers({
  //     team_id: this.team_id
  //   }).subscribe({
  //     next: (res: any) => {
  //       this.TeamMembersData = res.data || [];
  //       this.groupMembersByDesignation();
  //     },
  //     error: (err: any) => {
  //       console.error(err);
  //       this.TeamMembersData = [];
  //       this.designationGroups = [];
  //     }
  //   });
  // }

  getAllTeamMembers() {
    this.team_id = '';

    this._rest.AllteamsMembers().subscribe({
      next: (res: any) => {
        this.TeamMembersData = res.data || [];
        this.groupMembersByTeam();
      },
      error: (err: any) => console.log(err)
    });
  }

  findTeamMembers() {

    if (!this.team_id) {
      alert('Please select a team');
      return;
    }

    this._rest.findTeamMembers({
      team_id: this.team_id
    }).subscribe({
      next: (res: any) => {
        this.TeamMembersData = res.data || [];
        this.groupMembersByTeam();
      },
      error: (err: any) => {
        console.log(err);
        this.TeamMembersData = [];
        this.designationGroups = [];
      }
    });
  }

  groupMembersByTeam() {

    const grouped: { [key: string]: any[] } = {};

    this.TeamMembersData.forEach((member: any) => {

      const teamId = String(member.team_id);

      if (!grouped[teamId]) {
        grouped[teamId] = [];
      }

      grouped[teamId].push(member);
    });

    this.designationGroups = Object.keys(grouped).map((teamId: string) => ({
      team_id: teamId,
      TeamName: grouped[teamId][0].TeamName,
      members: grouped[teamId]
    }));
  }
  // Group members according to their team designation
  groupMembersByDesignation() {

    const grouped: { [key: string]: any[] } = {};

    this.TeamMembersData.forEach((member: any) => {

      const designation =
        member.Team_Designation?.trim() || 'Unassigned';

      if (!grouped[designation]) {
        grouped[designation] = [];
      }

      grouped[designation].push(member);
    });

    this.designationGroups = Object.keys(grouped).map(
      (designation: string) => ({
        designation: designation,
        members: grouped[designation]
      })
    );
  }

  AddTeams() {
    if (this.Teamform.invalid) {
      this.Teamform.markAllAsTouched();
      return;
    }

    this._rest.AddTeams(this.Teamform.value).subscribe({
      next: (res: any) => {
        alert(res.message || 'Team added successfully');
        this.Teamform.reset();
        this.getteams();
      },
      error: (err: any) => {
        console.error(err);
        alert(err.error?.message || 'Unable to add team');
      }
    });
  }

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

    this._rest.AddTeamMembers(data).subscribe({
      next: (res: any) => {

        alert(res.message || 'Team member added successfully');

        this.Teammemberform.reset();

        // Refresh selected team's board
        this.team_id = data.team_id;
        this.findTeamMembers();

        this.getteams();
        this.getEmployee();

      },
      error: (err: any) => {
        console.error(err);
        alert(err.error?.message || 'Something went wrong');
      }
    });
  }

  viewMember(emp: any) {
    console.log('Selected team member:', emp);
    this._rest.getemployeebyid(emp.emp_id).subscribe({
      next: (res: any) => {
        console.log('Employee Details:', res);

        if (res.success && res.data && res.data.length > 0) {
          this.employeedetails = res.data[0];

          // Open modal after API response
          const modalElement = document.getElementById('exampleModalempview');

          if (modalElement) {
            const modal = new bootstrap.Modal(modalElement);
            modal.show();
          }
        } else {
          alert('Employee details not found.');
        }
      },
      error: (err: any) => {
        console.error('Employee Details Error:', err);
        alert('Unable to load employee details.');
      }
    });
    // Use your employee-by-ID API to load full employee details.
  }

  prepareAddMember() {
    if (this.team_id) {
      this.Teammemberform.patchValue({
        team_id: this.team_id
      });
    }
  }

  // @Input() team_id: any;

  // AllTeams: any[] = [];
  // employees: any[] = [];
  // TeamMembersData: any[] = [];
  // Teamform: FormGroup;

  // Teammemberform: FormGroup;

  // constructor(private _rest: RestService) {
  //   this.Teamform = new FormGroup({
  //     TeamName: new FormControl('', [Validators.required])
  //   });

  //   this.Teammemberform = new FormGroup({
  //     team_id: new FormControl('', [Validators.required]),
  //     emp_id: new FormControl('', [Validators.required]),
  //     designation: new FormControl('', [Validators.required])
  //   })
  // }

  // ngOnInit(): void {
  //   this.getteams();
  //   this.getEmployee();
  //   this.getAllTeamMembers()
  // }

  // getEmployee() {
  //   this._rest.InformationbyteamName().subscribe((data: any) => {
  //     console.log(data);
  //     this.employees = data.data;
  //   }, (err: any) => {
  //     console.log(err);
  //   })
  // }

  // getteams() {
  //   this._rest.AllTeams().subscribe((data: any) => {
  //     console.log(data);
  //     this.AllTeams = data.data
  //   }, (err: any) => {
  //     console.log(err);
  //   });
  // }

  // AddTeams() {
  //   this._rest.AddTeams(this.Teamform.value).subscribe((data: any) => {
  //     this.AllTeams = data.data;
  //     console.log(data);
  //     this.getteams();
  //     this.Teamform.reset;
  //   }, (err: any) => {
  //     console.log(err);
  //   });
  // }

  // TeamMember() {
  //   if (this.Teammemberform.invalid) {
  //     this.Teammemberform.markAllAsTouched();
  //     return;
  //   }
  //   const formData = this.Teammemberform.getRawValue();
  //   const data = {
  //     team_id: Number(formData.team_id),
  //     emp_id: Number(formData.emp_id),
  //     designation: String(formData.designation)
  //   };
  //   console.log('Sending Team Member Data:', data);
  //   this._rest.AddTeamMembers(data).subscribe({
  //     next: (res: any) => {
  //       console.log(res);

  //       alert(res.message);

  //       this.Teammemberform.reset();

  //       this.getAllTeamMembers();
  //       this.getteams();
  //     },
  //     error: (err: any) => {
  //       console.log('API Error:', err);
  //       alert(err.error?.message || 'Something went wrong');
  //     }
  //   });
  // }

  // getAllTeamMembers() {
  //   this._rest.AllteamsMembers().subscribe((data: any) => {
  //     console.log(data);
  //     this.TeamMembersData = data.data;
  //   }, (err: any) => {
  //     console.log(err);
  //   });
  // }

  // findTeamMembers() {
  //   this._rest.findTeamMembers({ team_id: this.team_id }).subscribe((data: any) => {
  //     if (data && data.data && data.data.length > 0) {
  //       console.log(data);
  //       this.TeamMembersData = data.data;
  //     } else {
  //       this.TeamMembersData = []
  //     }
  //   }, (err: any) => {
  //     console.log(err);
  //   });
  // }

}
