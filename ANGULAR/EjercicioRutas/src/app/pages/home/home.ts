import { Component, inject, OnInit, signal } from '@angular/core';
import { UserCard } from '../../components/user-card/user-card';
import { IUser } from '../../interfaces/user';
import { UserService } from '../../service/user';

@Component({
  imports: [UserCard],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private userService = inject(UserService);

  users = signal<IUser[]>([]);
  page = signal(1);
  totalPages = signal(1);
  error = signal('');

  ngOnInit() {
    this.loadUsers(1);
  }

  loadUsers(page: number) {
    this.userService.getAll(page).subscribe({
      next: (res) => {
        this.users.set(res.results);
        this.page.set(res.page);
        this.totalPages.set(res.total_pages);
        this.error.set('');
      },
      error: () => this.error.set('No se han podido cargar los usuarios'),
    });
  }

  deleteUser(user: IUser) {
    if (!confirm(`¿Deseas borrar al usuario ${user.first_name}?`)) return;

    this.userService.delete(user._id).subscribe({
      next: () => {
        alert(`Usuario ${user.first_name} eliminado correctamente`);
        this.loadUsers(this.page());
      },
      error: () => alert('No se ha podido eliminar el usuario'),
    });
  }

  pages(): number[] {
    return Array.from({ length: this.totalPages() }, (_, i) => i + 1);
  }
}