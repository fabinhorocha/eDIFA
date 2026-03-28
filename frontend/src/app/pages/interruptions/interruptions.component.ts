import { Component, OnInit, OnDestroy } from '@angular/core';
import { FilterViewModel } from '../../models/filter.model';
import { ChartViewModel,  InterruptionViewModel } from '../../models/interruptions.model';
import { InterruptionsService } from './interruptions.service';
import { FilterService } from '../../@theme/components/filter/filter.service';






@Component({
  selector: 'edf-interruptions',
  templateUrl: './interruptions.component.html',
  styleUrls: ['./interruptions.component.scss']
})
export class InterruptionsComponent implements OnInit, OnDestroy {

  
  flipped: boolean = false;      

  selectedTypes: string[];

  filterModel: FilterViewModel;

  chartInscription: any;

  filterInscription: any;  

  interruptionsData: InterruptionViewModel[]; 
  
  chartViewData: ChartViewModel;   
   
  alive = true;

  constructor(private interruptionsService: InterruptionsService, private filterService: FilterService) {    
              
   }

 
  ngOnInit() {
                     
        this.interruptionsService.sendinterruptionsModel(null);   
          this.interruptionsService.sendChartModel(null);

          this.flipped = false;
          this.selectedTypes = [];

          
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
    this.chartInscription.unsubscribe();  
    this.filterInscription.unsubscribe();          
        
  }



  toggle() {
    this.flipped = !this.flipped;
  }

  getData(currentFilter: FilterViewModel){

  
    var startDate =  currentFilter.StartDate;
    var endDate =  currentFilter.EndDate;
    var zone = currentFilter.Zone ? currentFilter.Zone.idZone.toString() : null;
    var line = currentFilter.Line ? currentFilter.Line.idLine.toString() : null;
    var station = currentFilter.Station ? currentFilter.Station.idStation.toString() : null;
    var equip = currentFilter.Equipment ? currentFilter.Equipment.idEquipment.toString() : null;
    this.interruptionsData = [];

    this.chartInscription = 
      this.interruptionsService.getChartData(equip, station, line, zone, startDate, endDate)
        .subscribe( result => {
                  
         this.interruptionsData = result as InterruptionViewModel[];          


          this.renderChart();
          

        }, error => {
         // this.notificationService.setError(error.message);          
        });
  
  }

  renderChart(){
        
      this.fillChart();      
      this.fillTable(this.interruptionsData);
    
  }

  fillChart(){
    
    let interruptionsGroup =  [];
    let types = this.selectedTypes;
    let intData = types && types.length > 0 ? 
      this.interruptionsData.filter(function(f) { 
        return types.includes(f.interruptionGroup.Code as never)  ;
      } ) : this.interruptionsData ;
    
      //Group By + Sum
    intData.forEach(function (i) {
    
      var existsInt = interruptionsGroup.filter(function(f) { return f.Label === i.intCode.literalCode + " - "+ i.intCode.Description; })[0];
      
      var color = '';
      
      switch(i.interruptionGroup.Code){

          case 'PO': 
              color = 'rgb(0, 0, 153)';
            break;
          case 'PNO': 
              color = 'rgb(204, 0, 102)';
            break;
          case 'PP': 
              color = 'rgb(0,153,0)';
            break;
          case 'PE': 
              color = 'rgb(194,53,49)';
            break;
          default:
              color = '#000';            
            break;

      }

      if(existsInt)
        existsInt.Time += i.minutes;
      else        
        interruptionsGroup.push(
          { Label:  i.intCode.literalCode + " - "+ i.intCode.Description, Color: color, Time: i.minutes  });
      

    });

    //Order By
    interruptionsGroup = interruptionsGroup.sort((obj1,obj2) => {
      if (obj1.Time > obj2.Time) {
          return 1;
      }        
      if (obj1.Time < obj2.Time) {
          return -1;
      }        
      return 0;
    });

    this.chartViewData = new ChartViewModel();

    let labels = [];
    let data =[];
    let details = [];
    

    //Top 10
    // interruptionsGroup.slice(0,10).forEach(function (g) {     
    //   labels.push(g.Label);
    //   data.push(g.Time);
    //   details.push(intData.filter(function(f){ return f.intCode.literalCode + " - "+ f.intCode.Description === g.Label}));
    // });
    
   
    
     interruptionsGroup.forEach(function (g) {                 
      labels.push(g.Label);
      data.push({value: g.Time, itemStyle: { color: g.Color}});
      details.push(intData.filter(function(f){ return f.intCode.literalCode + " - "+ f.intCode.Description === g.Label}));
    });
    

    this.chartViewData.Labels = labels;          
    this.chartViewData.Details = details;
    this.chartViewData.Data = new Array();
    this.chartViewData.Data.push(data);          
    this.chartViewData.Series = ['Interrupções (min)'];    

    this.interruptionsService.sendChartModel(this.chartViewData); 

  }

  fillTable(dataDetails: any[]){
    
    let types = this.selectedTypes;
    let intData = types && types.length > 0 ? 
      dataDetails.filter(function(f) { 
        return types.includes(f.interruptionGroup.Code as never)  ;
      } ) : dataDetails ;
      
      
    this.interruptionsService.sendinterruptionsModel(intData); 

  }

  changeType(types: string[]){

    this.selectedTypes = types;
    this.renderChart();

  }
  
  changeTable(intHist: any[]){

    this.fillTable(intHist);
    this.flipped = !this.flipped;

  }

  

}
