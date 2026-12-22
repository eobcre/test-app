import { Component, inject, input, output } from '@angular/core';

import { UserService, User, UserPermissions } from '../../../services/users';

import { Button } from '../../../components/button/button';

@Component({
  selector: 'app-permissions',
  imports: [Button],
  templateUrl: './permissions.html',
  styleUrl: './permissions.css',
})
export class Permissions {
  // inject
  private userService = inject(UserService);

  // input
  users = input.required<User[]>();
  userId = input<number | null>(null);
  selectedUserId = input<number | null>(null);
  permissions = input.required<UserPermissions>();
  saveMessage = input<string>('');

  // output
  permissionsLoaded = output<UserPermissions>();
  savePermissions = output<void>();
  onPermissionChange = output<{
    key: keyof UserPermissions;
    checked: boolean;
  }>();

  // initial display - retrieve permissions
  ngOnInit() {
    this.getPermissions();
  }

  getPermissions() {
    const id = this.userId();

    if (id === null) return;

    this.userService.getPermissionsApi(id).subscribe({
      next: (res) => {
        console.log('res:', res);
        console.log('permissions:', res.permissions);
        this.permissionsLoaded.emit(res.permissions);
        // console.log('res', res);
      },
      error: (error) => {
        console.error('Users API error...', error);
      },
    });
  }
}
