import { Component, computed, EventEmitter, Input, input, output, Output } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';
import { User } from './user.model';
import { CardComponent } from "../shared/card/card.component";

const randomNumber = Math.floor(Math.random() * DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  imports: [CardComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  
  @Input({required : true}) user!: User;
  @Input({ required: true }) selected!:boolean;

  @Output() selectedUser = new EventEmitter();

  get imagePath() {
    // const user = this.user() as any;
    return `assets/users/${this.user.avatar}`;
  }
  
  onSelect(){
    this.selectedUser.emit(this.user);
  }
  
  // we can use this below if not above one 
  // user = input.required<any>();
  // selectedUser = output<string>();
  
  
  // imagePath=computed(() => {
    //   debugger
    //   return `assets/users/${this.user().avatar}`;
    // })
  }