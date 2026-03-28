import { Observable } from 'rxjs';

export class UserViewModel
{
    Login: string;

    Name: string

    Domain: string;

    Groups: GroupViewModel[]    

    Picture: string;
}



export class GroupViewModel{

    Name: string;
    Domain: boolean;
    
}


export abstract class UserData {
    abstract getUser();      
    abstract getCurrrentUser() : Observable<UserViewModel>;
    abstract setCurrentUser(userModel: UserViewModel);     
}
  