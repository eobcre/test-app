import { Component, inject, signal } from '@angular/core';

import { UserManagement } from '../tabs/user-management/user-management';
import { Permissions } from '../tabs/permissions/permissions';
import { AdminAddUser } from '../../components/admin/admin-add-user/admin-add-user';

import { UserService, User } from '../../services/users';

@Component({
  selector: 'app-admin-role',
  imports: [UserManagement, Permissions, AdminAddUser],
  templateUrl: './admin-main-page.html',
  styleUrl: './admin-main-page.css',
})
export class AdminRole {
  private userService = inject(UserService);

  // signal
  users = signal<User[]>([]);
  isAddUserOpen = signal(false);
  selectedUserId = signal<number | null>(null);

  // tabs
  adminTab: 'user-management' | 'permissions' = 'user-management';

  // initial display users
  ngOnInit() {
    this.getUsers();
  }

  getUsers() {
    this.userService.getUsersApi().subscribe({
      next: (res) => {
        this.users.set(res.users);
        // console.log('res', res);
      },
      error: (error) => {
        console.error('Users API error...', error);
      },
    });
  }

  // add user popup
  onAddUser() {
    this.isAddUserOpen.set(true);
  }

  onClose() {
    this.isAddUserOpen.set(false);
  }

  // grid - radio button
  onUserSelected(id: number): void {
    this.selectedUserId.set(id);

    console.log(`Selected User ID: ${id}`);
  }

  // dropdown - remove users
  onRemoveUser(id: number): void {
    this.userService.removeUsersApi(id).subscribe({
      next: () => {
        console.log('Removed.');
        this.users.update((users) => users.filter((user) => user.id !== id));
      },
      error: (error) => {
        console.error('Failed to remove user...', error);
      },
    });
  }
}
