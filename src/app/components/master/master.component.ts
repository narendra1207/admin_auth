import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { FormsModel } from 'src/app/shared/formsmodel.model';

@Component({
  selector: 'app-master',
  templateUrl: './master.component.html',
  styleUrls: ['./master.component.css']
})
export class MasterComponent implements OnInit {

  allUsers:any;
  formsValueObj:FormsModel= new FormsModel();
  constructor( private _apiServices:ApiService ,private _toastr:ToastrService  , private _activatedRoute:ActivatedRoute, private _router:Router){

  }

  ngOnInit(){
  
    this.getAllUsers();
  
  }


getAllUsers(){

  this._apiServices.getUsers()
  .subscribe(res=>{
    // debugger;
    this.allUsers=res;
    this.formsValueObj= this.allUsers;
    console.log(this.formsValueObj)

  })

}

edit(user:any){
// this._apiServices.getUserById(data.id)
// .subscribe(res=>{
//   console.log(res)
//  this._router.navigate(['/signup'])
// })

this.formsValueObj.id= user.id ;

}

deleteUser(rcv:any){
  
  this._apiServices.deleteuserDetailse(rcv.id)
  this._toastr.success('User deleted ' , 'Successfully Deleted')
  this.getAllUsers();
  
}

}
