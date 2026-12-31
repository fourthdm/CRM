import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EmployeeComponent } from './pages/employee/employee.component';
import { AdminComponent } from './pages/admin/admin.component';
import { AdminloginComponent } from './common/adminlogin/adminlogin.component';
import { EmploginComponent } from './common/emplogin/emplogin.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HomeComponent } from './pages/home/home.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { MainlayoutComponent } from './layout/mainlayout/mainlayout.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { HeaderComponent } from './layout/header/header.component';
import { TeamComponent } from './pages/team/team.component';
import { TaskComponent } from './pages/task/task.component';
import { ChatComponent } from './pages/chat/chat.component';
import { RoleComponent } from './pages/role/role.component';
import { ReportsComponent } from './pages/reports/reports.component';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';
import { EmployeetaskComponent } from './pages/employeetask/employeetask.component';
import { ProjectComponent } from './pages/project/project.component';
import { ViewprojectComponent } from './views/viewproject/viewproject.component';
import { TaskmanageComponent } from './pages/taskmanage/taskmanage.component';
import { NgxPaginationModule } from 'ngx-pagination';

@NgModule({
  declarations: [
    AppComponent,
    EmployeeComponent,
    AdminComponent,
    AdminloginComponent,
    EmploginComponent,
    HomeComponent,
    DashboardComponent,
    MainlayoutComponent,
    SidebarComponent,
    HeaderComponent,
    TeamComponent,
    TaskComponent,
    ChatComponent,
    RoleComponent,
    ReportsComponent,
    EmployeetaskComponent,
    ProjectComponent,
    ViewprojectComponent,
    TaskmanageComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    ToastrModule.forRoot(
      {
        timeOut: 3000,
        positionClass: 'toast-top-right',
        preventDuplicates: true,
        progressBar: true,
        closeButton: true
      }
    ),
    BrowserAnimationsModule,
    NgxPaginationModule
  ],
  providers: [{
    provide:HTTP_INTERCEPTORS,
    useClass:AuthInterceptor,
    multi:true
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
