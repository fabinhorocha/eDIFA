import { Component, OnInit, OnDestroy } from '@angular/core';
import { FilterViewModel } from '../../../models/filter.model';
import { FilterService } from './filter.service';
import { DatePipe } from '@angular/common';
import { NgbCalendar, NgbDate } from '@ng-bootstrap/ng-bootstrap';
import { UserData } from '../../../models/user.model';
import { Zone } from '../../../models/zone.model';
import { Line } from '../../../models/line.model';



declare var $: any;



@Component({
  selector: 'eDifa-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss'],
 
})
export class FilterComponent implements OnInit, OnDestroy {

  
  filterModel: FilterViewModel = new FilterViewModel();    
  filterInscription: any; 
  

  constructor(private filterService: FilterService, private datePipe: DatePipe, private calendar: NgbCalendar, private userService: UserData ) {   
    
    this.filterInscription = this.filterService.getFilterModelData()
    .subscribe( result => {
      this.filterModel = result as FilterViewModel;           
      
      this.setDataDefault();      
      this.filterService.sendFilterModel(this.filterModel);      
    }, error => {                          
      //this.notificationService.setError(error.message);          
    });
  }

  ngOnInit() {        

    

       

  
  }

  setDataDefault(){

    this.filterModel.User.Picture = 'assets/images/male.png';      
    this.userService.setCurrentUser(this.filterModel.User);
    
    this.filterModel.StartDateNgb = this.calendar.getNext(this.calendar.getToday(), 'd', -1);
    this.filterModel.EndDateNgb = this.calendar.getNext(this.calendar.getToday(), 'd', -1);
    
    this.filterModel.StartDate = this.filterModel.StartDateNgb.day +'/'+ this.filterModel.StartDateNgb.month+'/'+this.filterModel.StartDateNgb.year;
    this.filterModel.EndDate =  this.filterModel.EndDateNgb.day +'/'+  this.filterModel.EndDateNgb.month+'/'+ this.filterModel.EndDateNgb.year;  
    

  }

  ngOnDestroy(){
    this.filterInscription.unsubscribe();        
  }

  onChangeZone(){       
    this.filterModel.Line = null;
    this.filterModel.Station = null;
    this.filterModel.Equipment = null;    
  }
  

  onChangeLine(){        
    this.filterModel.Station = null;
    this.filterModel.Equipment = null;
  }

  onChangeStation(){    
    this.filterModel.Equipment = null;
  }

  clearFilter(){
        
    this.filterModel.Zone = null;
    this.filterModel.Line = null;
    this.filterModel.Station = null;
    this.filterModel.Equipment = null;
    this.filterModel.Application = null;
    this.filterModel.Diameter = null;
    this.filterModel.Grade = null;
    this.filterModel.Thickness = null;
    this.setDataDefault();    

  }

  refreshReport(){

    this.filterModel.StartDate = this.filterModel.StartDateNgb.day +'/'+ this.filterModel.StartDateNgb.month+'/'+this.filterModel.StartDateNgb.year;
    this.filterModel.EndDate =  this.filterModel.EndDateNgb.day +'/'+  this.filterModel.EndDateNgb.month+'/'+ this.filterModel.EndDateNgb.year;        

    this.filterService.sendFilterModel(this.filterModel);    
    
  }

 

}
