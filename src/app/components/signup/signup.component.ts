import { Component, OnInit } from '@angular/core';
import {FormBuilder , FormGroup, Validators} from '@angular/forms';
import{ HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit{

// signUpForm !: FormGroup;
signUpForm !: any;

  constructor(private _fb: FormBuilder , private _http:HttpClient , private _router:Router , private _toastr:ToastrService ,private _apiService:ApiService , private _actRoute:ActivatedRoute){}

  ngOnInit(){

    // alert(this._actRoute.snapshot.params['id'])
    this.signUpForm= this._fb.group({
      fname:['', Validators.compose([Validators.required , Validators.minLength(3) , Validators.maxLength(10)])], 
     
      lname:['', Validators.compose([Validators.required , Validators.minLength(3) , Validators.maxLength(10)])],
      mobile:['', Validators.compose([Validators.required , Validators.minLength(3) , Validators.maxLength(10)])] ,
      role:['', Validators.compose([Validators.required ])] ,
      isactive:[false],
      // status:['', Validators.compose([Validators.required])] ,
      
      email:['', Validators.compose([Validators.required , Validators.email])] ,
      
       password:['', Validators.compose([Validators.required ])] ,
       gender:['', ] ,
        
    })
  }

  signup(){

    // console.log(this.signUpForm.value)
this._apiService.postUsers(this.signUpForm.value)
  .subscribe(res=>{
    this._toastr.success("Plaese Login " ,"User Register Success !!")
    this.signUpForm.reset();
    this._router.navigate(['/login'])
   }, err=>{
    alert("Something went wrong !!")
   })
 }

 updateUser(rcv:any){

this.signUpForm.controls['fname']= this.signUpForm.setValidators.rcv.fname
 }

}
