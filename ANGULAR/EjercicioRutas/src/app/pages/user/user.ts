import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IUser } from '../../interfaces/user';
import { UserService } from '../../service/user';

@Component({
  imports: [RouterLink],
  selector: 'app-user',
  styleUrl: './user.css',
  templateUrl: './user.html',
})
export class User implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private userService = inject(UserService);

  user = signal<IUser | null>(null);
  error = signal('');

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;

    this.userService.getById(id).subscribe({
      next: (res) => this.user.set(res),
      error: () => this.error.set('No se ha podido recuperar el usuario'),
    });
  }

  deleteUser() {
    const user = this.user();
    if (!user) return;
    if (!confirm(`¿Deseas borrar al usuario ${user.first_name}?`)) return;

    this.userService.delete(user._id).subscribe({
      next: () => {
        alert(`Usuario ${user.first_name} eliminado correctamente`);
        this.router.navigate(['/home']);
      },
      error: () => alert('No se ha podido eliminar el usuario'),
    });
  }
}