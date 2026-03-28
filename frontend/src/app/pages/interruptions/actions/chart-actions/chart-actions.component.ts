import { Component, OnInit, Output, EventEmitter, HostListener, Input } from '@angular/core';
import { Action, ChartViewModelAction } from '../../../../models/interruptions.model';
import { EChartOption } from 'echarts';
import { InterruptionsService } from '../../interruptions.service';

@Component({
  selector: 'edf-chart-actions',
  templateUrl: './chart-actions.component.html',
  styleUrls: ['./chart-actions.component.scss']
})
export class ChartActionsComponent implements OnInit {

  @Output() clickChart= new EventEmitter<Action[]>();    

  @Output() selectUsers = new EventEmitter<string[]>(); 

  @Output() selectStatus = new EventEmitter<any[]>(); 
  
  @Output() reloadData = new EventEmitter(); 
  
  @Input() actionFilters: any;

  selectedUsers: string[];

  selectedStatus: any[];
   
  flipped: boolean = false;   
  

  viewDataModel: ChartViewModelAction;
  

  chartInscription: any;  
 
  alive = true;

  screenHeight: number;
  
  screenWidth: number;

  chartHeight: number;  

  updateOption: any;

  chartOption: EChartOption = { 
    
    

    tooltip: {
        trigger: 'axis',
        axisPointer: {
            type: 'shadow'
        },
        
    },

    xAxis: {
      type: 'category',
      data: [],  
      name: '',    
    }, 

    yAxis: {
      type: 'value',
      name: 'Qtd', 

    }, 

    grid: {
        left: '3%',
        right: '12%',
        bottom: '6%',
        containLabel: true
    },

    series: [],
        

     dataZoom: [
            {
                type: 'slider',
                show: true,
                start: 0,
                end: 100,                                               
            },

        ],            

  };


  constructor(private interruptionService: InterruptionsService) { 


    this.getScreenSize();

    this.chartHeight = this.screenHeight / 2;

  }


  ngOnInit() {

    this.chartInscription = this.interruptionService.currentChartActionModel.subscribe( data=>{
            
      this.renderChart(data);
    
    });
  }
 


  ngOnDestroy(){
    this.chartInscription.unsubscribe();
  }

  renderChart(viewData: ChartViewModelAction){
    

      this.viewDataModel = viewData == null ? null : viewData;

      
      this.updateOption = {
        xAxis: {
          data: this.viewDataModel ? this.viewDataModel.Labels : null
        },
        series: this.viewDataModel?  this.viewDataModel.Series : null 
        };
             
  }

  @HostListener('window:resize', ['$event'])
  getScreenSize(event?) {
        this.screenHeight = window.innerHeight;
        this.screenWidth = window.innerWidth;          
  }


  toggle() {
    this.flipped= !this.flipped;
  }

 
  chartClicked(e: any): void {
          
     this.emitClickChart(this.viewDataModel.Details[e.dataIndex]);
  }
  

  emitClickChart(actiontHist) {
    this.clickChart.emit(actiontHist);
    this.flipped= !this.flipped;
  }

  changeUsers(e){
    this.emitSelectUsers(e);
  }

  emitSelectUsers(users: string[]) {
    this.selectUsers.emit(users);
  }

  changeStatus(e){
    this.emitSelectStatus(e);
  }

  emitSelectStatus(status: any[]) {
    this.selectStatus.emit(status);
  }

  toggleReload(){    
        
    this.reloadData.emit();
    
    
  }
 
 
}
