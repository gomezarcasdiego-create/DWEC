import { Component, inject, signal } from '@angular/core';
import { UserForm } from '../../components/user-form/user-form';
import { IUser } from '../../interfaces/user';
import { UserService } from '../../service/user';

@Component({
  imports: [UserForm],
  selector: 'app-newuser',
  styleUrl: './newuser.css',
  templateUrl: './newuser.html',
})
export class Newuser {
  private userService = inject(UserService);

  message = signal('');
  success = signal(false);

  createUser(user: Partial<IUser>) {
    this.userService.create(user).subscribe({
      next: () => {
        this.success.set(true);
        this.message.set(`Usuario ${user.first_name} creado correctamente`);
      },
      error: (err) => {
        this.success.set(false);
        this.message.set(err.error?.error ?? 'No se ha podido crear el usuario');
      },
    });
  }
}