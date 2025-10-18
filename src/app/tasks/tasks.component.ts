import { Component, Input } from '@angular/core';
import { dummyTasks } from './../dummy-tasks';
import { TaskComponent } from './task/task.component';
import { User } from './../user/user.model';
import { NewTaskComponent } from './new-task/new-task.component';
import { NewTask } from './tasks.model';
import { CardComponent } from '../shared/card/card.component';

@Component({
  selector: 'app-tasks',
  imports: [TaskComponent, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {

  @Input() user?: User;

  isAddTask=false; 

  tasks= dummyTasks;

  get selectedUserTasks(){
    return this.tasks.filter((task)=> (task.userId=== this.user?.id));
  }

  onCompleteTask(taskId:string){
    this.tasks=this.tasks.filter((task)=> task.id !== taskId);
  }

  addTask() {
    this.isAddTask=true;  
  }

  closeNewTask() {
    this.isAddTask=false;
  }

  addNewTask(newTask: NewTask) {
    debugger;
    const taskId= Math.random().toString();
    this.tasks.push({
      id: taskId,
      title: newTask.title,
      summary: newTask.summary,
      dueDate: newTask.dueDate,
      userId: this.user?.id || ''
    });

    // this.tasks.unshift({
    //   id: taskId,
    //   title: newTask.title,
    //   summary: newTask.summary,
    //   dueDate: newTask.dueDate,
    //   userId: this.user?.id || ''
    // });
    this.isAddTask=false;
  }

}
