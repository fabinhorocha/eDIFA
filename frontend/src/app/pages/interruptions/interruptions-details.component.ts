import { Component, OnInit, OnDestroy } from '@angular/core';
import { InterruptionHistory } from '../../models/interruptions.model';
import { FilterViewModel } from '../../models/filter.model';
import { InterruptionsService } from './interruptions.service';
import { FilterService } from '../../@theme/components/filter/filter.service';
import { formatDate } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'edf-interruptions-details',
  templateUrl: './interruptions-details.component.html',
  styleUrls: ['./interruptions-details.component.scss']
})
export class InterruptionsDetailsComponent implements OnInit, OnDestroy {

  filterModel: FilterViewModel;

  tableInscription: any;

  filterInscription: any;  

  interruptionsData: InterruptionHistory[]; 
    
  alive = true;

 
  
  constructor(private interruptionsService: InterruptionsService, private filterService: FilterService) { }

  ngOnInit() {

   
    this.interruptionsService.sendinterruptionsModel(null);   
    
    
    this.filterInscription = this.filterService.currentFilterModel.subscribe( model=>{
      this.filterModel = model;
      if(this.filterModel != null){ 
        this.getData(this.filterModel);       
      }

    }, error => {                          
      //this.notificationService.setError(error.message);          
    });
  }

  ngOnDestroy() {
    this.alive = false;
    this.tableInscription.unsubscribe();  
    this.filterInscription.unsubscribe();      
        
  }

  getData(currentFilter: FilterViewModel){

  
    var startDate =  currentFilter.StartDate;
    var endDate =  currentFilter.EndDate;
    var zone = currentFilter.Zone ? currentFilter.Zone.idZone.toString() : null;
    var line = currentFilter.Line ? currentFilter.Line.idLine.toString() : null;
    var station = currentFilter.Station ? currentFilter.Station.idStation.toString() : null;
    var equip = currentFilter.Equipment ? currentFilter.Equipment.idEquipment.toString() : null;
    this.interruptionsData = [];

    this.tableInscription = 
      this.interruptionsService.getChartData(equip, station, line, zone, startDate, endDate)
        .subscribe( result => {

          this.interruptionsData = result as InterruptionHistory[];          

          this.fillTable(this.interruptionsData);                    

        }, error => {
         // this.notificationService.setError(error.message);          
        });
  
  }

  fillTable(dataDetails: any[]){
        
    // let intData =  dataDetails ;
      
    //   let data = [];
    //   intData.forEach(function (i) {    
    //     data.push({
    //       idInterruptionHistory: i.idInterruptionHistory,
    //       Zone: i.Equipment.Zone.Description,
    //       Equipment: i.Equipment.Description,
    //       Date: formatDate(i.Date, 'dd/MM/yyyy','pt-BR'),
    //       literalCode: i.intCode.literalCode,
    //       Description: i.intCode.Description,
    //       Diff: i.Diff,          
    //     });                  
    //   });

//     let data = [];
//     dataDetails.forEach(i => {
          
//       data.push({

//           zone: i.zone.Description,
//           literalCode: i.intCode.literalCode,
//           description: i.intCode.Description,
//           avg: i.avg,
//           qty: i.qty,
//           minutes: i.minutes.toFixed(2),
//           hours: i.hours.toFixed(2),
//           qtyEquip: i.qtyEquip,
//           minutesEquip: i.minutesEquip.toFixed(2)
//       });        
  
// });
   
        
    this.interruptionsService.sendinterruptionsModel(dataDetails);     
  }


}
