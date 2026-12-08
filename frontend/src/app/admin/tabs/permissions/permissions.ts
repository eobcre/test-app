import { Component, inject, signal, input } from '@angular/core';

import { UserService, User, UserPermissions } from '../../../services/users';

import { Button } from '../../../components/button/button';

@Component({
  selector: 'app-permissions',
  imports: [Button],
  templateUrl: './permissions.html',
  styleUrl: './permissions.css',
})
export class Permissions {
  private userService = inject(UserService);

  users = input.required<User[]>();
  userId = input<number | null>(null);
  selectedUserId = input<number | null>(null);

  permissions = signal<UserPermissions>({
    can_read: false,
    can_edit: false,
    can_delete: false,
  });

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
        this.permissions.set(res.permissions);
        // console.log('res', res);
      },
      error: (error) => {
        console.error('Users API error...', error);
      },
    });
  }
}
