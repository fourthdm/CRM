import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { SocketService } from 'src/app/services/socket.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements OnInit {

  @ViewChild('messageContainer')
  messageContainer!: ElementRef;

  users: any[] = [];
  conversations: any[] = [];
  messages: any[] = [];
  members: any[] = [];

  selectedConversation: any = null;

  message = '';

  groupName = '';
  selectedMemberKeys: string[] = [];

  showGroupForm = false;

  currentUserKey = '';

  private subscriptions = new Subscription();
  private shouldScroll = false;

  constructor(private chatService: SocketService) {}

  ngOnInit(): void {

    this.chatService.connectSocket();

    this.loadUsers();
    this.loadConversations();

    // Get current user identity from JWT
    this.loadCurrentUser();

    this.subscriptions.add(
      this.chatService.onReceiveMessage()
        .subscribe((msg: any) => {

          const selectedId =
            this.selectedConversation?.conversation_id;

          if (
            Number(msg.conversation_id) === Number(selectedId)
          ) {
            this.messages.push(msg);
            this.shouldScroll = true;

            this.chatService.markRead(
              msg.conversation_id
            );
          }

          this.loadConversations();

        })
    );

  }

  loadCurrentUser(): void {

    try {

      const token = this.chatService.getToken();

      const payload = JSON.parse(
        atob(token.split('.')[1])
      );

      if (payload.emp_id !== undefined) {
        this.currentUserKey = `emp:${payload.emp_id}`;
      } else if (payload.id !== undefined) {
        this.currentUserKey = `admin:${payload.id}`;
      }

    } catch (error) {
      console.error('Unable to read user identity');
    }

  }

  loadUsers(): void {

    this.chatService.getUsers().subscribe({
      next: (res) => {
        if (res.success) {
          this.users = res.data;
        }
      },
      error: (err) => console.error(err)
    });

  }

  loadConversations(): void {

    this.chatService.getConversations().subscribe({
      next: (res) => {
        if (res.success) {
          this.conversations = res.data;
        }
      },
      error: (err) => console.error(err)
    });

  }

  openConversation(conversation: any): void {

    this.selectedConversation = conversation;

    this.messages = [];
    this.members = [];

    this.chatService.joinConversation(
      conversation.conversation_id
    );

    this.chatService.getMessages(
      conversation.conversation_id
    ).subscribe({
      next: (res) => {
        this.messages = res.data || [];
        this.shouldScroll = true;

        this.chatService.markRead(
          conversation.conversation_id
        );
      }
    });

    this.chatService.getMembers(
      conversation.conversation_id
    ).subscribe({
      next: (res) => {
        this.members = res.data || [];
      }
    });

  }

  startPrivateChat(user: any): void {

    this.chatService.createPrivateChat(
      user.user_key
    ).subscribe({
      next: (res) => {

        if (res.success) {

          this.chatService.joinConversation(
            res.conversation_id
          );

          this.chatService.getConversations()
            .subscribe(result => {

              if (result.success) {

                this.conversations = result.data;

                const conversation =
                  this.conversations.find(c =>
                    Number(c.conversation_id) ===
                    Number(res.conversation_id)
                  );

                if (conversation) {
                  this.openConversation(conversation);
                }

              }

            });

        }

      },
      error: (err) => {
        alert(err.error?.message || 'Unable to start chat');
      }
    });

  }

  toggleGroupMember(userKey: string): void {

    if (this.selectedMemberKeys.includes(userKey)) {

      this.selectedMemberKeys =
        this.selectedMemberKeys.filter(
          id => id !== userKey
        );

    } else {

      this.selectedMemberKeys.push(userKey);

    }

  }

  createGroup(): void {

    if (!this.groupName.trim()) {
      alert('Enter group name');
      return;
    }

    if (this.selectedMemberKeys.length === 0) {
      alert('Select group members');
      return;
    }

    this.chatService.createGroup(
      this.groupName,
      this.selectedMemberKeys
    ).subscribe({
      next: (res) => {

        if (res.success) {

          this.groupName = '';
          this.selectedMemberKeys = [];
          this.showGroupForm = false;

          this.chatService.joinConversation(
            res.conversation_id
          );

          this.loadConversations();

        }

      },
      error: (err) => {
        alert(err.error?.message || 'Group creation failed');
      }
    });

  }

  sendMessage(): void {

    const text = this.message.trim();

    if (!text || !this.selectedConversation) {
      return;
    }

    this.chatService.sendMessage({
      conversation_id:
        this.selectedConversation.conversation_id,
      message: text
    });

    this.message = '';

  }

  isMyMessage(msg: any): boolean {

    return msg.sender_key === this.currentUserKey;

  }

  ngAfterViewChecked(): void {

    if (this.shouldScroll && this.messageContainer) {

      const element =
        this.messageContainer.nativeElement;

      element.scrollTop = element.scrollHeight;

      this.shouldScroll = false;

    }

  }

  ngOnDestroy(): void {

    this.subscriptions.unsubscribe();

  }


}
