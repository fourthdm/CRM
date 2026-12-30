import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RestService } from 'src/app/services/rest.service';

@Component({
  selector: 'app-taskmanage',
  templateUrl: './taskmanage.component.html',
  styleUrls: ['./taskmanage.component.css']
})
export class TaskmanageComponent implements OnInit {

  tasks: any[] = [];
  AllTeams: any[] = [];
  employees: any[] = [];
  projects: any[] = [];

  loading = false;
  TaskForm: FormGroup;
  Selectedfile: File | null = null;
   statuses = [
    'Active',
    'In Progress',
    'Completed',
    'On Hold'
  ];

  constructor(private rest: RestService, private fb: FormBuilder) {
    this.TaskForm = this.fb.group({
      Project_Name: new FormControl(''),
      TaskName: new FormControl(''),
      TaskBrief: new FormControl(''),
      Attachfile: new FormControl(''),
      TeamName: new FormControl('', [Validators.required]),
      AssignTo: new FormControl('', [Validators.required]),
      AssignedBy: new FormControl('', [Validators.required]),
      Task_Status: new FormControl('', [Validators.required])
    })
  }


  ngOnInit(): void {
    this.getEmployeeTasks();
    this.Getallprojects();
    this.getEmployee();
    this.getteams();
  }


  Getallprojects() {
    this.rest.AllProjects().subscribe((data: any) => {
      console.log(data);
      this.projects = data.data;
    }, (err: any) => {
      console.log(err);
    })
  }


  getteams() {
    this.rest.AllTeams().subscribe((data: any) => {
      console.log(data);
      this.AllTeams = data.data
    }, (err: any) => {
      console.log(err);
    });
  }

  getEmployee() {
    this.rest.InformationbyteamName().subscribe((data: any) => {
      console.log(data);
      this.employees = data.data;
    }, (err: any) => {
      console.log(err);
    })
  }

  getEmployeeTasks() {
    this.loading = true;

    this.rest.EmployeeTask().subscribe({
      next: (res: any) => {
        this.tasks = res.tasks || [];
        this.loading = false;

        console.log('Employee Tasks:', this.tasks);
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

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

    this.rest.AddTask(formData).subscribe({
      next: (response: any) => {
        if (response.success) {
          this.TaskForm.reset();
          this.tasks = response.data
          this.ngOnInit();
        } else {
          alert('⚠️ ' + response.message);
        }
      },
      error: (err) => {
        console.error(err);
        alert('❌ Error while adding Task: ' + (err.error?.message || err.message));
      }
    });
  }


  updateTaskStatus(task: any) {
    console.log('Selected Task:', task);
    console.log('Task ID:', task.Task_id);
    if (!task.Task_id) {
      alert('Task ID is missing!');
      return;
    }
    const data = {
      Task_Status: task.Task_Status
    };

    this.rest.UpdateTAsk(task.Task_id, data).subscribe({
      next: (res: any) => {
        alert('Task status updated successfully!');
        this.getEmployeeTasks();
      },
      error: (err) => {
        console.error(err);
        alert(err.error?.message || 'Unable to update task status');
      }
    });
  }

}