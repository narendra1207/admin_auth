import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {


  apiUrl= "http://localhost:3000/signup"
  constructor(private _http:HttpClient) { }


  postUsers(data:any){
    return this._http.post(this.apiUrl,data)
  }
  getUsers(){
    return this._http.get(this.apiUrl)
  }
  getUserById(userid:number){
    return this._http.get(this.apiUrl +"/"+userid)
  }
  
  updateUsers(userid:number , inputdata:any){
    return this._http.put(this.apiUrl +"/"+userid ,inputdata )
  }
  deleteuserDetailse(id:any){
    // debugger;
    return this._http.delete(this.apiUrl+'/'+id)
    .subscribe(res=>{
      console.log(res)
    })
  }

  isLoggedIn(){
    return sessionStorage.getItem("email")!=null;
  }
  getUserRole(){
    return sessionStorage.getItem('role')!=null?sessionStorage.getItem('role')?.toString():'';
  }
}
