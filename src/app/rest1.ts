import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Rest1 {
  constructor(private rest:HttpClient){}
  strUrl:string="http://localhost:3000"
  getData(p:string):Observable<any>{
    return this.rest.get(this.strUrl+p);
  }

}
