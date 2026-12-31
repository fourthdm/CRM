import { keyframes } from '@angular/animations';
import { Component, Input, OnInit } from '@angular/core';
import { tick } from '@angular/core/testing';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { RestService } from 'src/app/services/rest.service';
import { StateService } from 'src/app/services/state.service';

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent implements OnInit {

  @Input() Project_code: any

  AllTask: any[] = [];
  AllTeams: any[] = [];
  employees: any[] = [];
  projects: any[] = [];

  TaskForm: FormGroup;
  Selectedfile: File | null = null;
  pro: any;

  constructor(private _rest: RestService, private fb: FormBuilder) {
    this.TaskForm = this.fb.group({
      Project_code: new FormControl(''),
      Project_Name: new FormControl(''),
      TaskName: new FormControl(''),
      TaskBrief: new FormControl(''),
      Attachfile: new FormControl(''),
      TeamName: new FormControl('', [Validators.required]),
      AssignTo: new FormControl('', [Validators.required]),
      AssignedBy: new FormControl('', [Validators.required]),
      Task_Status: new FormControl('', [Validators.required])
    });
  }

  ngOnInit(): void {
    this.getteams();
    this.gettask();
    this.getEmployee();
    this.Getallprojects();
  }

  Getallprojects() {
    this._rest.AllProjects().subscribe((data: any) => {
      console.log(data);
      this.projects = data.data;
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

  getEmployee() {
    this._rest.InformationbyteamName().subscribe((data: any) => {
      console.log(data);
      this.employees = data.data;
    }, (err: any) => {
      console.log(err);
    })
  }

  gettask() {
    this._rest.AllTasks().subscribe((data: any) => {
      console.log(data);
      this.AllTask = data.data;
    }, (err: any) => {
      console.log(err);
    });
  }

  // file Section 
  onFileSelected(event: any) {
    this.Selectedfile = event.target.files[0];
  }

  OnSubmitTask() {
    if (this.TaskForm.invalid) {
      alert('Please fill all required fields!');
      return;
    }
    const formData = new FormData();
    Object.keys(this.TaskForm.controls).forEach(key => {
      formData.append(key, this.TaskForm.get(key)?.value);
    });
    if (this.Selectedfile) {
      formData.append('Attachfile', this.Selectedfile);
    }
    this._rest.AddTask(formData).subscribe({
      next: (response: any) => {
        if (response.success) {
          this.TaskForm.reset();
          this.AllTask = response.data
          this.ngOnInit();
        } else {
          alert('⚠️ ' + response.message);
        }
      },
      error: (err) => {
        console.error(err);
        alert('❌ Error while adding Task:' + (err.error?.message || err.message));
      }
    });
  }

  FindaTasksbyProjectCode() {
    this._rest.TaskbyProjectCode({ Project_code: this.Project_code }).subscribe((data: any) => {
      if (data && data.data && data.data.length > 0) {
        console.log(data);
        this.AllTask = data.data;
      } else {
        this.AllTask = [];
      }
    }, (err: any) => {
      console.log(err);
    });
  }

}