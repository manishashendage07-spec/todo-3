import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodo } from '../../models/todo';
import { UniqueIdService } from '../../services/uuid.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {

  @ViewChild('todoItem') todoItem !: ElementRef

  @Input() getEditObj !: Itodo

  @Output() emitNewObj: EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Output() emitUpdateObj: EventEmitter<Itodo> = new EventEmitter<Itodo>()

  isInEditMode: boolean = false

  constructor(
    private _UuIdService: UniqueIdService,

  ) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.todoItem.nativeElement.value = this.getEditObj.todoItem
    this.isInEditMode = true
  }

  onTodoAdd() {
    let todoItemValue = this.todoItem.nativeElement.value

    if (todoItemValue) {
      let NewObj: Itodo = {
        todoItem: todoItemValue,
        todoId: this._UuIdService.uuidFunc()
      }
      this.emitNewObj.emit(NewObj)
      console.log(NewObj);
      this.todoItem.nativeElement.todoItemValue = ''

    }
  }

  onTodoUpdate() {
    let UPDATED_OBJ: Itodo = {
      todoItem: this.todoItem.nativeElement.value,
      todoId: this.getEditObj.todoId
    }
    this.emitUpdateObj.emit(UPDATED_OBJ)
    console.log(UPDATED_OBJ);
    this.todoItem.nativeElement.value=''
    this.isInEditMode=false

  }
}