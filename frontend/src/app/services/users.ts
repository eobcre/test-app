import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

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

  // display users
  getUsersApi() {
    return this.http.get<{ users: User[] }>('http://localhost:3000/api/admin/users', {
      withCredentials: true,
    });
  }

  // remove users
  removeUsersApi(id: number) {
    return this.http.patch(`http://localhost:3000/api/admin/remove/${id}`, {});
  }
}
