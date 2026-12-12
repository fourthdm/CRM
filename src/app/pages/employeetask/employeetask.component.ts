import { Component } from '@angular/core';
import { RestService } from 'src/app/services/rest.service';

@Component({
  selector: 'app-employeetask',
  templateUrl: './employeetask.component.html',
  styleUrls: ['./employeetask.component.css']
})
export class EmployeetaskComponent {
  tasks: any[] = [];
  loading = false;

  statuses = [
    'Active',
    'In Progress',
    'Completed',
    'On Hold'
  ];

  constructor(private rest: RestService) { }

  ngOnInit(): void {
    this.getEmployeeTasks();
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
