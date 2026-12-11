import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { io, Socket } from 'socket.io-client';

@Injectable({
  providedIn: 'root'
})
export class SocketService {

  private API = 'http://localhost:3000';

  private socket!: Socket;

  constructor(private http: HttpClient) { }

  getToken(): string {
    return localStorage.getItem('token') || '';
  }

  private getHeaders(): HttpHeaders {

    return new HttpHeaders({
      'x-access-token': this.getToken()
    });

  }

  connectSocket(): void {

    if (this.socket?.connected) return;

    this.socket?.disconnect();

    this.socket = io('http://localhost:3000', {
      auth: {
        token: this.getToken()
      }
    });

    this.socket.on('connect', () => {
      console.log('Connected to FourthDM Chat');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Chat connection error:', error.message);
    });

  }

  getUsers(): Observable<any> {
    return this.http.get(
      `${this.API}/users`,
      { headers: this.getHeaders() }
    );
  }

  getConversations(): Observable<any> {
    return this.http.get(
      `${this.API}/conversations`,
      { headers: this.getHeaders() }
    );
  }

  getMessages(id: number): Observable<any> {
    return this.http.get(
      `${this.API}/messages/${id}`,
      { headers: this.getHeaders() }
    );
  }

  getMembers(id: number): Observable<any> {
    return this.http.get(
      `${this.API}/members/${id}`,
      { headers: this.getHeaders() }
    );
  }

  createPrivateChat(user_key: string): Observable<any> {

    return this.http.post(
      `${this.API}/private`,
      { user_key },
      { headers: this.getHeaders() }
    );

  }

  createGroup(
    conversation_name: string,
    member_ids: string[]
  ): Observable<any> {

    return this.http.post(
      `${this.API}/group`,
      {
        conversation_name,
        member_ids
      },
      { headers: this.getHeaders() }
    );

  }

  joinConversation(id: number): void {
    this.socket.emit('join_conversation', id);
  }

  sendMessage(data: any): void {

    this.socket.emit(
      'send_message',
      data,
      (response: any) => {

        if (!response.success) {
          console.error(response.message);
        }

      }
    );

  }

  onReceiveMessage(): Observable<any> {

    return new Observable(observer => {

      const handler = (message: any) => {
        observer.next(message);
      };

      this.socket.on('receive_message', handler);

      return () => {
        this.socket.off('receive_message', handler);
      };

    });

  }

  markRead(id: number): void {
    this.socket.emit('mark_read', id);
  }

  disconnectSocket(): void {
    this.socket?.disconnect();
  }

  uploadImage(
    conversationId: number,
    files: File[],
    caption: string
  ): Observable<any> {

    const formData = new FormData();

    formData.append(
      'conversation_id',
      conversationId.toString()
    );

    formData.append('message', caption || '');

    files.forEach(file => {
      formData.append('file', file);
    });

    return this.http.post<any>(
      `${this.API}/upload`,
      formData,
      {
        headers: {
          'x-access-token': this.getToken()
        }
      }
    );
  }

  // uploadImage(
  //   conversationId: number,
  //   file: File,
  //   caption: string
  // ): Observable<any> {



  //   const formData = new FormData();

  //   formData.append(
  //     'conversation_id',
  //     conversationId.toString()
  //   );

  //   formData.append('file', file);

  //   formData.append('message', caption);

  //   return this.http.post(
  //     `${this.API}/upload`,
  //     formData,
  //     {
  //       headers: {
  //         'x-access-token': this.getToken()
  //       }
  //     }
  //   );

  // }

  // uploadImage(
  //   conversationId: number,
  //   file: File,
  //   caption: string
  // ): Observable<any> {

  //   const formData = new FormData();

  //   formData.append('conversation_id', conversationId.toString());
  //   formData.append('file', file);
  //   formData.append('message', caption);

  //   return this.http.post(
  //     `${this.API}/upload`,
  //     formData,
  //     {
  //       headers: this.getHeaders()
  //     }
  //   );

  // }

}
