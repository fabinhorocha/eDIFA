import { Component, OnInit } from '@angular/core';
import { QualityService } from './quality.service';
import { FilterService } from '../../@theme/components/filter/filter.service';
import { FilterViewModel } from '../../models/filter.model';
import { ChartViewModel } from '../../models/quality.model';
import { Session } from '../../models/session.model';

@Component({
  selector: 'edf-quality',
  templateUrl: './quality.component.html',
  styleUrls: ['./quality.component.scss']
})
export class QualityComponent implements OnInit {

 
  
  filterModel: FilterViewModel;

  chartInscription: any;

  filterInscription: any;  

  sessionInscription: any;

  qualityData: any[]; 

  sessionData: Session; 
   
  
  constructor(private qualityService: QualityService, private filterService: FilterService) { }

  ngOnInit() {
    
    this.qualityService.sendDefectsReworkModel(null);   
    this.qualityService.sendDefectsRejectionModel(null);   
    this.qualityService.sendChartModel(null);

    
    
    
      this.filterInscription = this.filterService.currentFilterModel.subscribe( model=>{
        this.filterModel = model; 

        if(this.filterModel != null)
            this.getData(9);        

      }, error => {                          
        //this.notificationService.setError(error.message);          
      });      

  }

  getData(idPage :number){

  
    this.sessionInscription = 
      this.qualityService.getSession(idPage)
        .subscribe( result => {
           
          this.sessionData = result as Session;

          this.getDataQuality(this.filterModel,this.sessionData);

        }, error => {
         // this.notificationService.setError(error.message);          
        });
  
  }

  getDataQuality(currentFilter: FilterViewModel, session: Session){

  
    var startDate =  currentFilter.StartDate;
    var endDate =  currentFilter.EndDate;
    var zone = currentFilter.Zone ? currentFilter.Zone.idAreaQuality.toString() : '';
    var line = currentFilter.Line ? currentFilter.Line.idLine.toString() : '';
    var station = currentFilter.Station && currentFilter.Station.stationQuality ? currentFilter.Station.stationQuality.codeQuality.toString() : '';
    var equip = currentFilter.Equipment && currentFilter.Equipment.stationQuality ? currentFilter.Equipment.stationQuality.codeQuality.toString().toString() : '';
    this.qualityData = [];

    this.chartInscription = 
      this.qualityService.getQualityChartParetoData(session, 1, equip, station, line, zone, startDate, endDate)
        .subscribe( result => {
           
          this.qualityData = result as any[];
                                                
          this.renderChart();                  
          

        }, error => {
         // this.notificationService.setError(error.message); 
         this.renderChart();         
        });
  
  }

  renderChart(){
        
    this.fillChart();      
    this.fillTable(this.qualityData);
  
}

fillChart(){
  
  var chartViewData: ChartViewModel[]; 
  chartViewData = [];

  this.qualityData.forEach(function (obj) {
    
    let labels = [];
    let dataCumulative =[];
    let dataCurrentPeriod =[];
    let dataCumulative100 =[];
    let details = [];
  
    if(obj.status){
        obj.result.chartDefect.forEach(function (g) {                 
          labels.push(g.GroupPareto);
          dataCumulative.push({value: g.Cumulative });
          dataCurrentPeriod.push({value: g.CurrentPeriodValue, name: g.Cumulative100}); 
          details.push(g.DetailsDefects);                   
        });
    }
    
    let chartView = new ChartViewModel();
    chartView.Labels = labels;          
    chartView.DetailsDefects = details;
    chartView.Data = new Array();
    chartView.Data.push(dataCumulative);    
    chartView.Data.push(dataCurrentPeriod);              
    chartView.Series = ['Cumulative','CurrentPeriod'];  
    
    chartViewData.push(chartView);

    

  })

  this.qualityService.sendChartModel(chartViewData); 
}

fillTable(dataDetails: any[]){
    
  if(dataDetails[0].status == true)
    this.qualityService.sendDefectsReworkModel(dataDetails[0].result.detailsDefects); 

  if(dataDetails[1].status == true)
    this.qualityService.sendDefectsRejectionModel(dataDetails[1].result.detailsDefects); 

}

// toggle() {
//   this.flipped = !this.flipped;
// }

changeTableRework(defHist: any[]){
  
  this.qualityService.sendDefectsReworkModel(defHist); 
  

}

changeTableRejection(defHist: any[]){
  
  this.qualityService.sendDefectsRejectionModel(defHist); 
  
}

}
