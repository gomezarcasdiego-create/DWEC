import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserForm } from '../../components/user-form/user-form';
import { IUser } from '../../interfaces/user';
import { UserService } from '../../service/user';

@Component({
  imports: [UserForm],
  selector: 'app-updateuser',
  styleUrl: './updateuser.css',
  templateUrl: './updateuser.html',
})
export class Updateuser implements OnInit {
  private route = inject(ActivatedRoute);
  private userService = inject(UserService);

  id = '';
  user = signal<IUser | null>(null);
  message = signal('');
  success = signal(false);

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id')!;

    this.userService.getById(this.id).subscribe({
      next: (res) => this.user.set(res),
      error: () => {
        this.success.set(false);
        this.message.set('No se ha podido recuperar el usuario');
      },
    });
  }

  updateUser(changes: Partial<IUser>) {
    this.userService.update(this.id, changes).subscribe({
      next: () => {
        this.success.set(true);
        this.message.set(`Usuario ${changes.first_name} actualizado correctamente`);
      },
      error: (err) => {
        this.success.set(false);
        this.message.set(err.error?.error ?? 'No se ha podido actualizar el usuario');
      },
    });
  }
}