import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  constructor() { }
 
   private unreadCountSubject = new BehaviorSubject<number>(0);

  unreadCount$ = this.unreadCountSubject.asObservable();

  setUnreadCount(count: number) {
    this.unreadCountSubject.next(count);
  }
  
  // private unreadCountSubject = new BehaviorSubject<number>(0);

  // unreadCount$ = this.unreadCountSubject.asObservable();

  // setUnreadCount(count: number) {
  //   this.unreadCountSubject.next(count);
  // }

  getUnreadCount(): number {
    return this.unreadCountSubject.value;
  }

}
