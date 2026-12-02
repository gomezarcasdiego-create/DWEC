import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IUser, IUsersResponse } from '../interfaces/user';

@Injectable({
    providedIn: 'root',
})
export class UserService {
    private http = inject(HttpClient);
    private url = 'https://peticiones.online/api/users';

    getAll(page: number = 1): Observable<IUsersResponse> {
        return this.http.get<IUsersResponse>(`${this.url}?page=${page}`);
    }

    getById(_id: string): Observable<IUser> {
        return this.http.get<IUser>(`${this.url}/${_id}`);
    }

    create(user: Partial<IUser>): Observable<IUser> {
        return this.http.post<IUser>(this.url, user);
    }

    update(_id: string, user: Partial<IUser>): Observable<IUser> {
        return this.http.put<IUser>(`${this.url}/${_id}`, user);
    }

    delete(_id: string): Observable<IUser> {
        return this.http.delete<IUser>(`${this.url}/${_id}`);
    }
}
