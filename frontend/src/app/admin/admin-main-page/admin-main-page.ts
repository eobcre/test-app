import { Component, inject, signal } from '@angular/core';

import { UserManagement } from '../tabs/user-management/user-management';
import { Permissions } from '../tabs/permissions/permissions';
import { UserService, User, UserPermissions } from '../../services/users';

@Component({
  selector: 'app-admin-role',
  imports: [UserManagement, Permissions],
  templateUrl: './admin-main-page.html',
  styleUrl: './admin-main-page.css',
})
export class AdminMainPage {
  // inject
  private userService = inject(UserService);

  // signal
  users = signal<User[]>([]);
  isAddUserOpen = signal(false);
  selectedUserId = signal<number | null>(null);
  permissions = signal<UserPermissions>({
    can_read: false,
    can_edit: false,
    can_delete: false,
  });
  saveMessage = signal<string>('');

  // tabs
  adminTab: 'user-management' | 'permissions' = 'user-management';

  // initial display - all users - user management tab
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

  // grid - radio button - user management tab
  onUserSelected(id: number): void {
    this.selectedUserId.set(id);
    // console.log(`Selected User ID: ${id}`);
  }

  // dropdown - remove users - user management tab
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

  // save permissions - permissions tab
  onSavePermissions() {
    // validation
    const id = this.selectedUserId();
    if (id === null) return;

    this.userService.savePermissionsApi(id, this.permissions()).subscribe({
      next: (res) => {
        console.log('Permissions saved successfully:', res);
        this.saveMessage.set('Permissions saved successfully.');
        // clear message in 3 sec
        setTimeout(() => {
          this.saveMessage.set('');
        }, 3000); // Clear the message after 3 seconds
      },
      error: (error) => {
        console.error('Error saving permissions:', error);
      },
    });
  }

  // check on update permissions - permissions tab
  onPermissionChange(key: keyof UserPermissions, checked: boolean) {
    this.permissions.update((curr) => ({
      ...curr,
      [key]: checked,
    }));
  }
}
