import { Component, EventEmitter, Output } from '@angular/core';

import { type NewTask } from './../tasks.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent {
  @Output() close=new EventEmitter();

  @Output() newTask=new EventEmitter<NewTask>();

  title='';
  summary=''
  dueDate='';

  cancelNewTask() {
    this.close.emit();
  }

  onSubmit() {
    debugger    
    this.newTask.emit({
      title: this.title,
      summary: this.summary,
      dueDate: this.dueDate
    });

  }

}
