import { Component, input, output } from '@angular/core';

import { User } from '../../../services/users';

import { AdminGrid } from '../../../components/admin/admin-grid/admin-grid';
import { Button } from '../../../components/button/button';

@Component({
  selector: 'app-user-management',
  imports: [AdminGrid, Button],
  templateUrl: './user-management.html',
  styleUrl: './user-management.css',
})
export class UserManagement {
  users = input.required<User[]>();
  selectedUserId = input<number | null>(null);

  addUser = output<void>();
  close = output<void>();
  userSelected = output<number>();
  removeUser = output<number>();

  // event forwarding - close
  onClose() {
    this.close.emit();
  }

  // event forwarding - selected user
  onUserSelected(id: number): void {
    this.userSelected.emit(id);
  }

  // event forwarding - remove users
  onRemoveUser(id: number): void {
    this.removeUser.emit(id);
  }
}
