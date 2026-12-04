import { Component, input } from '@angular/core';

import { User } from '../../services/users';

import { Button } from '../../components/button/button';

@Component({
  selector: 'app-permissions',
  imports: [Button],
  templateUrl: './permissions.html',
  styleUrl: './permissions.css',
})
export class Permissions {
  users = input.required<User[]>();
  selectedUserId = input<number | null>(null);
}
