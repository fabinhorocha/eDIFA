import { Component, OnInit, OnDestroy } from '@angular/core';
import { InterruptionsService } from '../interruptions.service';
import { FilterViewModel } from '../../../models/filter.model';
import { FilterService } from '../../../@theme/components/filter/filter.service';
import { Action, ChartViewModelAction } from '../../../models/interruptions.model';

@Component({
  selector: 'edf-actions',
  templateUrl: './actions.component.html',
  styleUrls: ['./actions.component.scss']
})
export class ActionsComponent implements OnInit, OnDestroy {

  dataInscription: any;
  filterInscription: any;
  filterModel: FilterViewModel;
  actionDataDetails: Action[];
  actionFilters: any;
  selectedUsers: string[];
  selectedStatus: any[];
  chartViewData: ChartViewModelAction;

  constructor(private interruptionsService: InterruptionsService, private filterService: FilterService) { }

  ngOnInit() {


    this.filterInscription = this.filterService.currentFilterModel.subscribe( model=>{
      this.filterModel = model; 

      if(this.filterModel != null){ 
        this.getData(this.filterModel);       
      }

    }, error => {                          
      //this.notificationService.setError(error.message);          
    });      
    

  }

  ngOnDestroy(){
    this.filterInscription.unsubscribe();
    this.dataInscription.unsubscribe();
  }

  getData(currentFilter : FilterViewModel){

    var startDate =  currentFilter.StartDate;
    var endDate =  currentFilter.EndDate;
    var zone = currentFilter.Zone ? currentFilter.Zone.idZone.toString() : null;
    var line = currentFilter.Line ? currentFilter.Line.idLine.toString() : null;
    var station = currentFilter.Station ? currentFilter.Station.idStation.toString() : null;
    var equip = currentFilter.Equipment ? currentFilter.Equipment.idEquipment.toString() : null;
    this.actionDataDetails=[];
    this.actionFilters = null;

    this.dataInscription = this.interruptionsService.getActions(equip, station, line, zone, startDate, endDate).subscribe( 
      (data: any) =>{
        
         if(data.status){

            this.actionFilters = data.result.filters;
            this.actionDataDetails = data.result.actions as Action[];
            

            this.renderChart();
         }

      }, error => {                          
        //this.notificationService.setError(error.message);          
      });    

  }

  renderChart(){
        
    this.fillChart();      
    this.fillTable();
  
}

  
  filterData(dataDetails: any[]){

    let users = this.selectedUsers && this.selectedUsers.length > 0 ? this.selectedUsers : this.actionFilters.users;    
    let status = this.selectedStatus && this.selectedStatus.length > 0 ? this.selectedStatus.map(({id})=> id) : this.actionFilters.status.map(({id})=> id);
      

    let filterData =  dataDetails.filter(function(f) { 
      return users.includes(f.Owner as never) &&  status.includes(f.Status as never);
    } )

    return filterData;

  }


  fillChart(){
    
    let actionsGroup:  any[] = [];
    let filterData = this.filterData(this.actionDataDetails);
    
      //Group By + Sum
    filterData.forEach(function (i) {
    
      var existsOwner = actionsGroup.filter(function(f) { return f.Label === i.Owner})[0];
            
      if(existsOwner){

          let existsStatus = existsOwner.statusGroup.filter(function(f){ return f.id === i.Status })[0];

          if(existsStatus)
            existsStatus.Qty += 1;
          else
            existsOwner.statusGroup.push({ id: i.Status,  Qty: 1  });
            
          existsOwner.detailsAction.push(i);
      }
      else        
        actionsGroup.push({ Label:  i.Owner, statusGroup: [{ id: i.Status,  Qty: 1  }], detailsAction: [i]});
      

    });    

    this.chartViewData = new ChartViewModelAction();    
    this.chartViewData.Labels = actionsGroup.map(({Label})=> Label);
    this.chartViewData.Details = actionsGroup.map(({detailsAction})=> detailsAction);
    this.chartViewData.Details.forEach((details: any)  => {
      
      details.forEach(element => {
        element.StatusLegend = this.actionFilters.status.filter((f: { id: number; })=> f.id === element.Status)[0];
      });
        

    });



    this.actionFilters.status.forEach(element => {
      element.data= [];
      actionsGroup.forEach(g=>{    
          let qty = g.statusGroup.filter((f: { id: number; })=> f.id === element.id).map(({Qty})=>Qty)[0];               
          element.data.push(qty ? qty : 0);                  
      });     
      

    });
    this.chartViewData.Series = this.actionFilters.status;
    this.interruptionsService.sendChartActionModel(this.chartViewData); 
  }



  fillTable(){
        
    let filterData =  this.filterData(this.actionDataDetails);      
    this.interruptionsService.sendActionsModel(filterData); 

  }

  changeTable(actionsData: any[]){
      
    this.interruptionsService.sendActionsModel(actionsData); 
  
  }

  changeUsers(users: string[]){

    this.selectedUsers = users;
    this.renderChart();

  }

  changeStatus(status: any[]){

    this.selectedStatus = status;
    this.renderChart();

  }


  reloadData(){
    this.getData(this.filterModel);  
  }

}
