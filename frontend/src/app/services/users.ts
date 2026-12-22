import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';

export interface UserPermissions {
  can_read: boolean;
  can_edit: boolean;
  can_delete: boolean;
}

export interface Permission {
  name: string;
  allowed: boolean;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
  permissions: Permission[];
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);

  // get users
  getUsersApi() {
    return this.http.get<{ users: User[] }>('${environment.apiUrl}/api/admin/users', {
      withCredentials: true,
    });
  }

  // get user permissions
  getPermissionsApi(userId: number) {
    return this.http.get<{ permissions: UserPermissions }>(
      `${environment.apiUrl}/api/admin/${userId}`,
      {
        withCredentials: true,
      },
    );
  }

  // remove users
  removeUsersApi(id: number) {
    return this.http.patch(`${environment.apiUrl}/api/admin/remove/${id}`, {});
  }

  // save permissions (update)
  savePermissionsApi(userId: number, permissions: UserPermissions) {
    return this.http.put(`${environment.apiUrl}/${userId}/permissions`, permissions, {
      withCredentials: true,
    });
  }
}
