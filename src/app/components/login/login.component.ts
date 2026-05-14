import { Component, OnInit } from '@angular/core';
import{FormBuilder, FormGroup, Validators} from "@angular/forms";
import{ HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import {ToastrService} from 'ngx-toastr'
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit{

  loginForm ! :FormGroup;

  constructor(private _fb:FormBuilder , private _http:HttpClient,private _router:Router , private _toastr:ToastrService){
    sessionStorage.clear();
  }

  ngOnInit(){
this.loginForm=this._fb.group({
  email:['', Validators.compose([Validators.required , Validators.email])] ,
      
  password:['', Validators.compose([Validators.required ])] 
   
})
  }


  login(){

    this._http.get<any>("http://localhost:3000/signup")
    .subscribe(res=>{
      let user = res.find((a:any)=>{
return a.email===this.loginForm.value.email && a.password===this.loginForm.value.password
      })
      if(user.isactive){
        // debugger;
this._toastr.success(" Conatct to admin for active" ,"User Login Success")
      
        sessionStorage.setItem("email" , user.email)
        sessionStorage.setItem("role" , user.role)
        this.loginForm.reset();
       this._router.navigate(["/home"])
       }else {
        this._toastr.warning("Please contact to Admin ","User is not active")
       }
      
    } , err=>{
      alert("Error from api")
      this._toastr.error("something went wrong in API" , " Error")
    })
  }
}
