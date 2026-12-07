import { Component, output } from '@angular/core';

@Component({
  selector: 'app-admin-add-user',
  imports: [],
  templateUrl: './admin-add-user.html',
  styleUrl: './admin-add-user.css',
})
export class AdminAddUser {
  close = output<void>();

  // event forwarding - close
  onClose() {
    this.close.emit();
  }
}
