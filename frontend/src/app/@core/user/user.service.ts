import { Injectable  } from '@angular/core';
import { HttpClient  } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { of as observableOf, Observable, BehaviorSubject } from 'rxjs';
import { UserViewModel } from '../../models/user.model';




@Injectable({
  providedIn: 'root'
})
export class UserService {


  //currentUserModel : any;

  private userModelSubject = new BehaviorSubject<any>(null);
  

  constructor(private http:HttpClient) { }

  // getUser() {
                
  //   return observableOf(this.http.get(environment.apiUrl + '/User/GetUser'));                

  // }

  getUser() {
                
    return this.http.get(environment.apiUrl + '/User/GetUser');                

  }

  

  // getCurrrentUser(){                
  //   return this.currentUserModel;                
  // }

  getCurrrentUser(): Observable<any>{                
    return this.userModelSubject.asObservable();               
  }
  
  setCurrentUser(userModel: UserViewModel) {     
        //this.currentUserModel = userModel;
        this.userModelSubject.next(userModel);
  } 

  
 
  
 
}
