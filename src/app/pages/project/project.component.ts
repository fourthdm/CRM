import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { RestService } from 'src/app/services/rest.service';

interface Team {
  team_id: number;
  TeamName: string;
}

interface Employee {
  emp_id: number;
  emp_name: string;
  emp_email?: string;
  designation?: string;
  Team_Designation?: string;
}

interface SelectedFile {
  file: File;
  name: string;
  size: number;
  type: string;
  preview: string | null;
}


@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.css']
})
export class ProjectComponent implements OnInit {

  apiurl = 'http://localhost:3000';

  // Project details
  Project_Name = '';
  Project_Type = '';
  Project_Description = '';
  Team_id: number | null = null;
  Deadline = '';
  Status = '';

  // Teams and employees
  teams: Team[] = [];
  employees: Employee[] = [];
  projects: any[] = [];
  // Selected employee IDs
  selectedEmpIds: number[] = [];

  // Selected files
  selectedFiles: SelectedFile[] = [];

  // Loading states
  isLoadingTeams = false;
  isLoadingEmployees = false;
  isSubmitting = false;

  // Messages
  successMessage = '';
  errorMessage = '';

  // File configuration
  maxFiles = 10;
  maxFileSize = 10 * 1024 * 1024;

  allowedExtensions = [
    'pdf',
    'doc',
    'docx',
    'txt',
    'jpg',
    'jpeg',
    'png',
    'webp'
  ];

  constructor(private http: HttpClient, private _rest: RestService) { }

  ngOnInit(): void {
    this.getAllTeams();
    this.Getallprojects();
  }


  Getallprojects() {
    this._rest.AllProjects().subscribe((data: any) => {
      console.log(data);
      this.projects = data.data;
    },(err:any)=>{
      console.log(err);
    })
  }

  // ------------------------------------
  // AUTHENTICATION HEADERS
  // ------------------------------------

  getHeaders(): HttpHeaders {

    const token = localStorage.getItem('token') || '';

    return new HttpHeaders({
      'x-access-token': token
    });
  }

  // ------------------------------------
  // GET ALL TEAMS
  // ------------------------------------

  getAllTeams(): void {

    this.isLoadingTeams = true;

    this.http.get<any>(
      `${this.apiurl}/AllTeamsMembers`,
      { headers: this.getHeaders() }
    ).subscribe({

      next: (res) => {

        if (res.success && res.data) {

          // AllTeamsMembers may return one row per employee.
          // Remove duplicate team records.
          const uniqueTeams = new Map<number, Team>();

          res.data.forEach((item: any) => {

            if (!uniqueTeams.has(Number(item.team_id))) {

              uniqueTeams.set(Number(item.team_id), {
                team_id: Number(item.team_id),
                TeamName: item.TeamName
              });

            }

          });

          this.teams = Array.from(uniqueTeams.values());

        } else {
          this.teams = [];
        }

        this.isLoadingTeams = false;
      },

      error: (err) => {

        console.error('Get Teams Error:', err);

        this.errorMessage = 'Unable to load teams';

        this.isLoadingTeams = false;
      }

    });

  }

  // ------------------------------------
  // WHEN TEAM CHANGES
  // ------------------------------------

  onTeamChange(): void {

    this.selectedEmpIds = [];
    this.employees = [];

    this.clearMessages();

    if (!this.Team_id) {
      return;
    }

    this.getTeamEmployees(Number(this.Team_id));

  }

  // ------------------------------------
  // GET EMPLOYEES BY TEAM
  // ------------------------------------

  getTeamEmployees(teamId: number): void {

    this.isLoadingEmployees = true;

    this.http.get<any>(
      `${this.apiurl}/TeamEmployees/${teamId}`,
      { headers: this.getHeaders() }
    ).subscribe({

      next: (res) => {
        if (res.success) {
          this.employees = res.data || [];
        } else {
          this.employees = [];
        }
        this.isLoadingEmployees = false;
      },
      error: (err) => {
        console.error('Team Employees Error:', err);
        this.errorMessage = 'Unable to load team employees';
        this.isLoadingEmployees = false;
      }
    });
  }

  // ------------------------------------
  // SELECT / DESELECT EMPLOYEE
  // ------------------------------------

  toggleEmployee(empId: number, event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    if (checkbox.checked) {
      if (!this.selectedEmpIds.includes(empId)) {
        this.selectedEmpIds.push(empId);
      }
    } else {
      this.selectedEmpIds = this.selectedEmpIds.filter(
        id => id !== empId
      );
    }
  }

  // ------------------------------------
  // SELECT ALL EMPLOYEES
  // ------------------------------------

  selectAllEmployees(event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    if (checkbox.checked) {
      this.selectedEmpIds = this.employees.map(
        emp => Number(emp.emp_id)
      );
    } else {
      this.selectedEmpIds = [];
    }
  }
  // ------------------------------------
  // CHECK EMPLOYEE SELECTED
  // ------------------------------------

  isEmployeeSelected(empId: number): boolean {
    return this.selectedEmpIds.includes(Number(empId));
  }

  // ------------------------------------
  // SELECT PROJECT FILES
  // ------------------------------------

  onProjectFilesSelected(event: Event): void {

    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      return;
    }

    const files = Array.from(input.files);

    for (const file of files) {

      const extension = file.name
        .split('.')
        .pop()
        ?.toLowerCase() || '';

      // Validate extension
      if (!this.allowedExtensions.includes(extension)) {
        this.errorMessage = `${file.name}: Invalid file format`;
        continue;
      }

      // Validate file size
      if (file.size > this.maxFileSize) {
        this.errorMessage = `${file.name}: Maximum file size is 10 MB`;
        continue;
      }
      // Check duplicate file
      const duplicate = this.selectedFiles.some(
        item =>
          item.name === file.name &&
          item.size === file.size
      );
      if (duplicate) {
        continue;
      }
      // Maximum files
      if (this.selectedFiles.length >= this.maxFiles) {
        this.errorMessage = 'Maximum 10 files are allowed';
        break;
      }

      let preview: string | null = null;

      // Image preview
      if (file.type.startsWith('image/')) {
        preview = URL.createObjectURL(file);
      }
      this.selectedFiles.push({
        file: file,
        name: file.name,
        size: file.size,
        type: file.type,
        preview: preview
      });

    }
    // Reset input so the same file can be selected again
    input.value = '';
  }

  // ------------------------------------
  // REMOVE SELECTED FILE
  // ------------------------------------

  removeProjectFile(index: number): void {
    const file = this.selectedFiles[index];
    if (file.preview) {
      URL.revokeObjectURL(file.preview);
    }
    this.selectedFiles.splice(index, 1);
  }

  // ------------------------------------
  // FORMAT FILE SIZE
  // ------------------------------------

  formatFileSize(size: number): string {
    if (size < 1024) {
      return size + ' B';
    }
    if (size < 1024 * 1024) {
      return (size / 1024).toFixed(2) + ' KB';
    }
    return (size / (1024 * 1024)).toFixed(2) + ' MB';
  }

  // -----------------------------------
  // GET FILE ICON
  // ------------------------------------

  getFileIcon(fileType: string): string {

    if (fileType.includes('pdf')) {
      return 'bi bi-file-earmark-pdf text-danger';
    }

    if (fileType.includes('word')) {
      return 'bi bi-file-earmark-word text-primary';
    }

    if (fileType.includes('text')) {
      return 'bi bi-file-earmark-text text-secondary';
    }

    if (fileType.startsWith('image/')) {
      return 'bi bi-file-earmark-image text-success';
    }

    return 'bi bi-file-earmark';

  }

  // ------------------------------------
  // SUBMIT PROJECT
  // ------------------------------------

  addProject(): void {
    this.clearMessages();
    // Validate project name
    if (!this.Project_Name.trim()) {
      this.errorMessage = 'Please enter project name';
      return;
    }

    // Validate project type
    if (!this.Project_Type.trim()) {
      this.errorMessage = 'Please select project type';
      return;
    }

    // Validate team
    if (!this.Team_id) {
      this.errorMessage = 'Please select a team';
      return;
    }

    // Validate employees
    if (this.selectedEmpIds.length === 0) {
      this.errorMessage = 'Please select at least one employee';
      return;
    }

    // Validate deadline
    if (!this.Deadline) {
      this.errorMessage = 'Please select project deadline';
      return;
    }

    if (this.selectedFiles.length > this.maxFiles) {
      this.errorMessage = 'Maximum 10 files are allowed';
      return;
    }

    // Create FormData
    const formData = new FormData();

    formData.append('Project_Name', this.Project_Name.trim());
    formData.append('Project_Type', this.Project_Type);

    formData.append('Project_Description', this.Project_Description || '');
    formData.append('Team_id', String(this.Team_id));
    formData.append('Deadline', this.Deadline);
    formData.append('Status', this.Status);
    // Multiple employee IDs
    formData.append('emp_ids', JSON.stringify(this.selectedEmpIds));

    // Multiple project attachments
    this.selectedFiles.forEach(item => {
      formData.append(
        'Project_Inputdata',
        item.file
      );
    });

    this.isSubmitting = true;

    this.http.post<any>(
      `${this.apiurl}/AddProjects`,
      formData,
      { headers: this.getHeaders() }
    ).subscribe({

      next: (res) => {

        console.log('Project Added:', res);

        if (res.success) {

          this.successMessage =
            res.message || 'Project added successfully';

          this.resetForm();

          // Keep success message visible after reset
        } else {

          this.errorMessage =
            res.message || 'Unable to add project';

        }
        this.isSubmitting = false;
      },

      error: (err) => {

        console.error('Add Project Error:', err);

        this.errorMessage =
          err.error?.message || 'Something went wrong';
        this.isSubmitting = false;
      }
    });

  }

  // ------------------------------------
  // RESET FORM
  // ------------------------------------

  resetForm(): void {

    // Revoke image preview URLs
    this.selectedFiles.forEach(file => {

      if (file.preview) {
        URL.revokeObjectURL(file.preview);
      }

    });

    this.Project_Name = '';
    this.Project_Type = '';
    this.Project_Description = '';
    this.Team_id = null;
    this.Deadline = '';
    this.Status = ''
    this.selectedEmpIds = [];
    this.selectedFiles = [];
    this.employees = [];

  }

  // ------------------------------------
  // CLEAR MESSAGES
  // ------------------------------------

  clearMessages(): void {

    this.successMessage = '';
    this.errorMessage = '';

  }

  // ------------------------------------
  // COMPONENT DESTROY
  // ------------------------------------

  ngOnDestroy(): void {

    this.selectedFiles.forEach(file => {

      if (file.preview) {
        URL.revokeObjectURL(file.preview);
      }

    });

  }

  getSelectedTeamName(): string {

    const team = this.teams.find(
      t => Number(t.team_id) === Number(this.Team_id)
    );

    return team ? team.TeamName : 'Not selected';

  }

}
