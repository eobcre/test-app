import { Component, inject, OnInit, signal } from '@angular/core';

import { UserManagement } from '../user-management/user-management';
import { Permissions } from '../permissions/permissions';
import { AdminAddUser } from '../../components/admin-add-user/admin-add-user';

import { UserService, User } from '../../services/users';

@Component({
  selector: 'app-admin-role',
  imports: [UserManagement, Permissions, AdminAddUser],
  templateUrl: './admin-role.html',
  styleUrl: './admin-role.css',
})
export class AdminRole implements OnInit {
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
    console.log('admin-role', id);
    this.userService.removeUsersApi(id).subscribe({
      next: () => {
        console.log('removed');
        this.users.update((users) => users.filter((user) => user.id !== id));
      },
      error: (error) => {
        console.error('Failed to remove user...', error);
      },
    });
  }
}
