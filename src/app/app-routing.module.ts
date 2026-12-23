import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminloginComponent } from './common/adminlogin/adminlogin.component';
import { HomeComponent } from './pages/home/home.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AdminComponent } from './pages/admin/admin.component';
import { EmployeeComponent } from './pages/employee/employee.component';
import { MainlayoutComponent } from './layout/mainlayout/mainlayout.component';
import { TeamComponent } from './pages/team/team.component';
import { ChatComponent } from './pages/chat/chat.component';
import { TaskComponent } from './pages/task/task.component';
import { EmployeetaskComponent } from './pages/employeetask/employeetask.component';
import { ProjectComponent } from './pages/project/project.component';
import { ViewprojectComponent } from './views/viewproject/viewproject.component';
import { EmploginComponent } from './common/emplogin/emplogin.component';


const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: EmploginComponent },

  {
    path: 'home',
    component: MainlayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'admin', component: AdminComponent, title: 'Admin pages' },
      { path: 'employee', component: EmployeeComponent },
      { path: 'team', component: TeamComponent },
      { path: 'project', component: ProjectComponent },
      { path: 'tasks', component: TaskComponent },
      { path: 'chat', component: ChatComponent },
      { path: 'employeeTask', component: EmployeetaskComponent },
      { path: 'viewprojects/:Project_id', component:ViewprojectComponent},
      { path: '**', redirectTo: 'dashboard' }
    ]
  },

  { path: '**', redirectTo: 'login' }
];

// const routes: Routes = [
//   { path: ' ', redirectTo: 'login', pathMatch: "full" },
//   { path: 'login', component: AdminloginComponent },
//   {
//     path: 'home', component: HomeComponent, children: [
//       { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
//       { path: 'dashboard', component: MainlayoutComponent },
//       { path: 'admin', component: AdminComponent, title: 'Admin pages' },
//       { path: 'employee', component: EmployeeComponent },
//       { path: 'team', component: TeamComponent },
//       { path: 'tasks', component: TaskComponent },
//       { path: 'chat', component: ChatComponent },
//       { path: 'employeeTask', component: EmployeetaskComponent },

//       { path: '**', redirectTo: 'dashboard' }
//     ]
//   },
//   { path: '**', redirectTo: 'login' }
// ];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
