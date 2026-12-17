import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { renderAsync } from 'docx-preview';
import { RestService } from 'src/app/services/rest.service';

@Component({
  selector: 'app-viewproject',
  templateUrl: './viewproject.component.html',
  styleUrls: ['./viewproject.component.css']
})
export class ViewprojectComponent implements OnInit {

   AllProjects: any[] = [];

  txtContent: string = '';

  showTxtPreview = false;
  showDocxPreview = false;

  selectedFileName = '';

  constructor(private http: HttpClient, private _activeroute: ActivatedRoute, private _rest:RestService) {}

  ngOnInit(): void {
    this.projectbyid();
  }

 projectbyid() {
    this._activeroute.params.subscribe(params => {
      const Project_id = params['Project_id'];
      this._rest.ProjectbyId(Project_id).subscribe((data: any) => {
        console.log(data);
        this.AllProjects = data.data;   this.loadProjects(data);
      },(err:any)=>{
        console.log(err);
      });
    });
  }

  // Call this after receiving projects from API
  loadProjects(response: any) {

    this.AllProjects = (response.data || []).map((p: any) => {

      let files: any[] = [];

      try {
        if (p.Project_Inputdata) {
          files = typeof p.Project_Inputdata === 'string'
            ? JSON.parse(p.Project_Inputdata)
            : p.Project_Inputdata;

          if (!Array.isArray(files)) {
            files = [];
          }
        }
      } catch (error) {
        console.error('Invalid project attachment JSON:', error);
        files = [];
      }

      return {
        ...p,
        files: files
      };
    });

    console.log('Projects with files:', this.AllProjects);
  }

  // View TXT file
  viewTxtFile(url: string, fileName: string) {

    this.http.get(url, { responseType: 'text' }).subscribe({
      next: (data) => {
        this.txtContent = data;
        this.selectedFileName = fileName;

        this.showTxtPreview = true;
        this.showDocxPreview = false;
      },
      error: (err) => {
        console.error(err);
        alert('Unable to open TXT file. Check the file URL and S3 CORS.');
      }
    });
  }

  // View DOCX file
  viewDocxFile(url: string, fileName: string) {

    this.http.get(url, { responseType: 'blob' }).subscribe({
      next: async (blob) => {

        try {
          const container = document.getElementById('docx-container');

          if (!container) {
            return;
          }

          container.innerHTML = '';

          await renderAsync(blob, container);

          this.selectedFileName = fileName;
          this.showDocxPreview = true;
          this.showTxtPreview = false;

        } catch (error) {
          console.error('DOCX preview error:', error);
          alert('Unable to preview DOCX file.');
        }
      },
      error: (err) => {
        console.error(err);
        alert('Unable to load DOCX file. Check the file URL and S3 CORS.');
      }
    });
  }

  // Download file
  downloadFile(url: string, fileName: string) {

    this.http.get(url, { responseType: 'blob' }).subscribe({
      next: (blob) => {

        const objectUrl = window.URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = objectUrl;
        a.download = fileName;

        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        window.URL.revokeObjectURL(objectUrl);
      },
      error: (err) => {
        console.error(err);
        alert('Unable to download file. Check the file URL and S3 CORS.');
      }
    });
  }

  closePreview() {
    this.showTxtPreview = false;
    this.showDocxPreview = false;
    this.txtContent = '';
  }

  // AllProjects: any[] = [];

  // constructor(private _rest: RestService, private _activeroute: ActivatedRoute, private http:HttpClient) { }

  // ngOnInit(): void {
  //   this.projectbyid();
  // }

  // projectbyid() {
  //   this._activeroute.params.subscribe(params => {
  //     const Project_id = params['Project_id'];
  //     this._rest.ProjectbyId(Project_id).subscribe((data: any) => {
  //       console.log(data);
  //       this.AllProjects = data.data;
  //     },(err:any)=>{
  //       console.log(err);
  //     });
  //   });
  // }
  // projectFiles: any[] = [];

  // txtContent: string = '';

  // showTxtPreview = false;
  // showDocxPreview = false;

  // // View TXT file
  // viewTxtFile(url: string) {
  //   this.http.get(url, { responseType: 'text' })
  //     .subscribe({
  //       next: (data) => {
  //         this.txtContent = data;
  //         this.showTxtPreview = true;
  //         this.showDocxPreview = false;
  //       },
  //       error: (err) => {
  //         console.error('TXT file error:', err);
  //         alert('Unable to open TXT file');
  //       }
  //     });
  // }

  // // View DOCX file
  // viewDocxFile(url: string) {
  //   this.http.get(url, {
  //     responseType: 'blob'
  //   }).subscribe({
  //     next: async (blob) => {
  //       try {
  //         const container = document.getElementById('docx-container');

  //         if (!container) return;

  //         container.innerHTML = '';

  //         await renderAsync(blob, container);

  //         this.showDocxPreview = true;
  //         this.showTxtPreview = false;

  //       } catch (error) {
  //         console.error('DOCX preview error:', error);
  //         alert('Unable to preview DOCX file');
  //       }
  //     },
  //     error: (err) => {
  //       console.error('DOCX file error:', err);
  //       alert('Unable to load DOCX file. Please check file URL and CORS.');
  //     }
  //   });
  // }

}
