import { Injectable } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";


@Injectable({
    providedIn:'root'
})

export class TodoService {

    constructor(
        private _snackBarService:MatSnackBar
    ) { }

    snackBar(msg:string){
        this._snackBarService.open(msg,'close',{
            duration:3000,
            verticalPosition:'top',
            horizontalPosition:'left'
        })
    }

}