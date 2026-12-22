import { Component, input, output } from '@angular/core';

import { Button } from '../../button/button';
import { Dropdown } from '../../dropdown/dropdown';

import { User } from '../../../services/users';

@Component({
  selector: 'app-admin-grid',
  imports: [Button, Dropdown],
  templateUrl: './admin-grid.html',
  styleUrl: './admin-grid.css',
})
export class AdminGrid {
  // input
  users = input.required<User[]>();
  selectedUserId = input<number | null>(null);

  // output
  userSelected = output<number>();
  removeUser = output<number>();

  // toggle dropdown
  dropdownUserId: number | null = null;

  toggleDropdown(userId: number): void {
    // console.log(`Dropdown User ID: ${userId}`);
    this.dropdownUserId = this.dropdownUserId === userId ? null : userId;
  }

  // event forwarding - selected user
  onUserSelected(id: number): void {
    this.userSelected.emit(id);
  }

  // event forwarding - remove users
  onRemoveUser(id: number): void {
    this.removeUser.emit(id);
    this.dropdownUserId = null;
  }
}
