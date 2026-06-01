import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  getTodos !: Itodo

  editObj !: Itodo

  constructor(private _snackBarService:TodoService) { }

  ngOnInit(): void {
  }

  todosArr: Itodo[] = [
    {
      todoItem: "Rxjs",
      todoId: "01"
    },
    {
      todoItem: "React",
      todoId: "02"
    },
    {
      todoItem: "Node.js",
      todoId: "03"
    }
  ];

  newObj(todo: Itodo) {
    this.todosArr.push(todo)
    this._snackBarService.snackBar(`Todo Item with id ${todo.todoId} is Added Successfully`)

  }

  onUpdateObj(update: Itodo) {
    let getIndex = this.todosArr.findIndex(t => t.todoId === update.todoId)
    this.todosArr[getIndex] = update
    this._snackBarService.snackBar(`Todo Item with id ${update.todoId} is upadted successfully`)
  }


  onTodoRemove(id: string) {
    let GET_INDEX = this.todosArr.findIndex(t => t.todoId === id)
    this.todosArr.splice(GET_INDEX, 1)
    this._snackBarService.snackBar(`todo item with id ${id} id removed successfully`)
  }

  onTodoEdit(edit: Itodo) {
    this.editObj = edit
  }

}
