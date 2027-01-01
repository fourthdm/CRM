import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { StateService } from './state.service';
import { Socket } from 'socket.io-client';

interface LoginResponse {
  success: boolean;
  message: string;
  data: string;
}

@Injectable({
  providedIn: 'root'
})
export class RestService {

  apiurl = 'http://localhost:3000';

  private socket!: Socket;

  constructor(private _http: HttpClient, private _router: Router, private _state: StateService) { }

  Login(data: any) {
    return this._http.post(this.apiurl + '/login', data);
  }

  Addemployeebyteam(data: any) {
    this._state.CheckToken();
    const headers = new HttpHeaders({ 'x-access-token': this._state.token });
    return this._http.post(this.apiurl + '/AddEmp', data, { headers: headers });
  }

  InformationbyteamName() {
    this._state.CheckToken();
    const headers = new HttpHeaders({ 'x-access-token': this._state.token });
    return this._http.get(this.apiurl + '/Allempinformationofteam', { headers: headers });
  }

  EmployeeTask() {
    this._state.CheckToken();
    const headers = new HttpHeaders({ 'x-access-token': this._state.token });
    return this._http.get(this.apiurl + '/EmployeeTasks', { headers: headers });
  }

  EmployeeProject() {
    this._state.CheckToken();
    const headers = new HttpHeaders({ 'x-access-token': this._state.token });
    return this._http.get(this.apiurl + '/EmployeeProjects', { headers: headers });
  }

  UpdateTAsk(Task_id: number, data: any) {
    this._state.CheckToken();
    const headers = new HttpHeaders({ 'x-access-token': this._state.token });
    return this._http.put(this.apiurl + '/UpdateEmployeeTaskStatus/' + Task_id, data, { headers: headers });
  }

  AddTeamMembers(data: any) {
    this._state.CheckToken();
    const headers = new HttpHeaders({ 'x-access-token': this._state.token });
    return this._http.post(this.apiurl + '/AddTeamMember', data, { headers: headers });
  }

  findTeamMembers(data: any) {
    this._state.CheckToken();
    const headers = new HttpHeaders({ 'x-access-token': this._state.token });
    return this._http.post(this.apiurl + '/TeamsMembersbyTeam', data, { headers: headers });
  }

  AllteamsMembers() {
    return this._http.get(this.apiurl + '/AllTeamsMembers');
  }

  AddTeams(data: any) {
    return this._http.post(this.apiurl + '/AddTeam', data);
  }

  AllTeams() {
    return this._http.get(this.apiurl + '/Allteam');
  }

  Totalteam() {
    return this._http.get(this.apiurl + '/TotalTeam');
  }

  TotalEmployee() {
    return this._http.get(this.apiurl + '/TotalEmployee')
  }

  TotalProjects() {
    return this._http.get(this.apiurl + '/TotalProject')
  }

  TotalCompleteTask() {
    return this._http.get(this.apiurl + '/AllCompletedTask');
  }

  TotalActiveTask() {
    return this._http.get(this.apiurl + '/AllActiveTask');
  }

  AddTask(formdata: FormData) {
    return this._http.post(this.apiurl + '/AddTask', formdata);
  }

  AllTasks() {
    return this._http.get(this.apiurl + '/AllTask');
  }

  // Admin Login
  AdminLogin(data: any) {
    return this._http.post<LoginResponse>(`${this.apiurl}/Admin_login`, data);
  }

  // Employee Login
  EmployeeLogin(data: any) {
    return this._http.post<LoginResponse>(`${this.apiurl}/Emplogin`, data);
  }

  // Save Login Details
  saveSession(token: string, userType: string) {
    const decoded: any = jwtDecode(token);
    localStorage.setItem('token', token);
    localStorage.setItem('userType', userType);
    localStorage.setItem('user', JSON.stringify(decoded));
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUser(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  getUserType(): string | null {
    return localStorage.getItem('user');
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) {
      return false;
    }
    try {
      const decoded: any = jwtDecode(token);
      if (!decoded.exp || decoded.exp * 1000 <= Date.now()) {
        this.logout();
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    localStorage.removeItem('user');
    this._router.navigate(['/login']);
  }

  AllProjects() {
    this._state.CheckToken();
    const headers = new HttpHeaders({ 'x-access-token': this._state.token });
    return this._http.get(this.apiurl + '/AllProjects', { headers: headers });
  }

  ProjectbyId(Project_id: any) {
    this._state.CheckToken();
    const headers = new HttpHeaders({ 'x-access-token': this._state.token });
    return this._http.get(this.apiurl + '/projectbyid/' + Project_id, { headers: headers });
  }

  TaskbyId(Task_id: any) {
    this._state.CheckToken();
    const headers = new HttpHeaders({ 'x-access-token': this._state.token });
    return this._http.get(this.apiurl + '/TaskByid/' + Task_id, { headers: headers });
  }

  TaskbyProjectCode(data: any) {
    return this._http.post(this.apiurl + '/TaskByProjectCode', data);
  }

  Deleteemployee(emp_id: number, password: string, Deletion_Reason: string) {
    this._state.CheckToken();
    const headers = new HttpHeaders({ 'x-access-token': this._state.token });
    return this._http.post(this.apiurl + "/Deleteemployee/" + emp_id, { password, Deletion_Reason }, { headers });
  }

  getemployeebyid(emp_id: any) {
    return this._http.get(this.apiurl + '/Employeebyid/' + emp_id);
  }

  getprojectbyid(emp_id: any) {
    return this._http.get(this.apiurl + '/GetprojectbyempId/' + emp_id);
  }

  getAssigntasks(AssignTo: any) {
    return this._http.get(this.apiurl + '/Taskbyemployee/' + AssignTo)
  }

}