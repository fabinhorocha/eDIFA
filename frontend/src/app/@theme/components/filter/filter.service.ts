import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { BehaviorSubject} from 'rxjs';
import { FilterViewModel } from '.././../../models/filter.model';





@Injectable({
  providedIn: 'root'
})
export class FilterService {
  
  
   private filterModelSubject = new BehaviorSubject<any>(null);
   currentFilterModel = this.filterModelSubject.asObservable();
   
  
  
  constructor(private http:HttpClient) {

  }

  getFilterModelData(){
    return this.http.get(environment.apiUrl + '/Filter/GetFilterModel')
  }

 
  sendFilterModel(filterModel: FilterViewModel) {    
    this.filterModelSubject.next(filterModel);    
  }


  updateFilterModel() {    
    this.filterModelSubject.next(1);    
  }

  



}
