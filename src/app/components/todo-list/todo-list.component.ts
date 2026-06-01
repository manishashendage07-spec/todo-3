import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() getTodos !: Itodo[]

  @Output() emitRemoveObj: EventEmitter<string> = new EventEmitter<string>()
  @Output() emitEditObj: EventEmitter<Itodo> = new EventEmitter<Itodo>()

  constructor(
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  onTodoEdit(todo: Itodo) {
    this.emitEditObj.emit(todo)
  }

  onTodoRemove(id: string) {
    console.log(id);
    let conFIg = new MatDialogConfig()
    conFIg.width = '400px';
    conFIg.disableClose = true;
    conFIg.data = `Are you sure you want to delete this Item ?`
    let matClose = this._matDialog.open(GetConfirmComponent, conFIg)
    matClose.afterClosed()
      .subscribe(isConfirm => {
        if (isConfirm === true)
          this.emitRemoveObj.emit(id)
      })
    }

  trackByFunc(index: number, item: Itodo): string {
    return item.todoId;
  }

}
