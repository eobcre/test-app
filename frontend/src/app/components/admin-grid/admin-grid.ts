import { Component, input } from '@angular/core';

import { Button } from '../button/button';
import { Dropdown } from '../dropdown/dropdown';

import { User } from '../../services/users';

@Component({
  selector: 'app-admin-grid',
  imports: [Button, Dropdown],
  templateUrl: './admin-grid.html',
  styleUrl: './admin-grid.css',
})
export class AdminGrid {
  users = input.required<User[]>();

  // dropdown
  dropdownUserId: number | null = null;

  toggleDropdown(userId: number): void {
    console.log(`userId: ${userId}`);
    this.dropdownUserId = this.dropdownUserId === userId ? null : userId;
  }

  // dropdown - remove user
  onRemoveUser(): void {}
}
