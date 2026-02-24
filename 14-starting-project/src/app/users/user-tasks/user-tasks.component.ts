import { Component, computed, DestroyRef, inject, input, OnInit } from '@angular/core';
import { UsersService } from '../users.service';
import { ActivatedRoute, RouterOutlet, RouterLink } from '@angular/router';
import { map } from 'rxjs/internal/operators/map';

@Component({
  selector: 'app-user-tasks',
  standalone: true,
  templateUrl: './user-tasks.component.html',
  styleUrl: './user-tasks.component.css',
  imports: [RouterOutlet, RouterLink],
})
export class UserTasksComponent implements OnInit {

  private usersService = inject(UsersService);
  private activatedRoute = inject(ActivatedRoute);

  private destroyRef = inject(DestroyRef);

  userName = '';

  //userId = this.activatedRoute.paramMap.pipe(map(params => params.get('userId')!));
  // userName = computed(() => {
  //   const user = this.usersService.users.find(u => u.id === this.userId);
  //   return user ? user.name : 'Unknown User';
  // })

  //userId = input.required<string>();

  // userName = computed(() => {
  //   const user = this.usersService.users.find(u => u.id === this.userId());
  //   return user ? user.name : 'Unknown User';
  // });


  ngOnInit(): void {
    console.log(this.activatedRoute);

    const subscriotion = this.activatedRoute.paramMap.subscribe({
      next: paramMap => {
        this.userName = this.usersService.users.find(u => u.id === paramMap.get('userId'))?.name ?? 'Unknown User';
      }
    });

    this.destroyRef.onDestroy(() => subscriotion.unsubscribe());
  }
}
