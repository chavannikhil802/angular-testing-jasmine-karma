import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  constructor() {
    // console.log("SharedService constructor");
  }

  mySharedFunction() {
    // console.log("In mySharedFunction()");
  }
}
