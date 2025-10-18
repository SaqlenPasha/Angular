import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { UserComponent } from './user/user.component';
import { CommonModule } from '@angular/common';
import { DUMMY_USERS } from './dummy-users';
import { TasksComponent } from './tasks/tasks.component';
import { User } from './user/user.model';
import { CardComponent } from './shared/card/card.component';
@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UserComponent, CommonModule, TasksComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  

  dummyUsers = DUMMY_USERS;

  selectedUser?: User;

  onSelectUser(user:any){
    this.selectedUser=user;
    console.log(user);
  }

}
