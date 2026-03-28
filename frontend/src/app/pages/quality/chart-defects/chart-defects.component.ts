import { Component, OnInit, OnDestroy, HostListener, Output, EventEmitter, Input } from '@angular/core';
import { ChartViewModel } from '../../../models/quality.model';
import { EChartOption } from 'echarts';
import { QualityService } from '../quality.service';
import { DefectHistory } from '../../../models/quality.model';
import { Subject } from 'rxjs';

@Component({
  selector: 'edf-chart-defects',
  templateUrl: './chart-defects.component.html',
  styleUrls: ['./chart-defects.component.scss']
})
export class ChartDefectsComponent implements OnInit, OnDestroy {  


  @Output() clickChartRework = new EventEmitter<DefectHistory[]>();    
  @Output() clickChartRejection = new EventEmitter<DefectHistory[]>();    
  flippedRework: boolean = false; 
  flippedRejection: boolean = false; 


  viewDataModelRework: ChartViewModel;

  viewDataModelRejection: ChartViewModel;

  chartInscription: any;  
 
  alive = true;

  screenHeight: number;
  
  screenWidth: number;

  chartHeight: number;

  updateOptionRework: any;

  updateOptionRejection: any;

  chartOptionRework: EChartOption = { 
    
    // legend:{
    //   selected: {
    //     'Cumulative' : true,
    //     'CurrentPeriod' : true
    //   }
    // },

    tooltip: {
        trigger: 'axis',
        axisPointer: {
            type: 'shadow'
        },
        formatter: function (params, ticket, callback) {
                  
          //return params[0].name + "</br>"+params[0].marker+""+params[0].value.toFixed(2)+ "</br>"+params[1].marker+""+params[1].value.toFixed(2)
          return params[0].name + "</br>"+params[0].marker+""+params[1].name.toFixed(2)+ "</br>"+params[1].marker+""+params[1].value.toFixed(3)
        }
    },

    yAxis: {
      type: 'value',
      name: '%', 

    }, 
    grid: {
        left: '3%',
        right: '12%',
        bottom: '6%',
        containLabel: true
    },
    xAxis: {
      type: 'category',
      data: [],  
      name: '',    
    }, 
      
    series: [{
      name: 'Cumulative',
      data: [],
      type: 'line',
      itemStyle: {
        color: 'rgb(204, 0, 102)'
      }
    },
    {
      name: 'CurrentPeriod',
      data: [],
      type: 'bar',
      itemStyle: {
        color: 'rgb(0,153,0)'
      }
    }
  ],

     dataZoom: [
            {
                type: 'slider',
                show: true,
                start: 0,
                end: 100,                                               
            },
            // {
            //     type: 'inside',
            //     start: 0,
            //     end: 100
            // },
            // {
            //     start:0,
            //     show: true,
            //     yAxisIndex: 0,
            //     filterMode: 'empty',
            //     left: '90%'
            // }
        ],            

  };

  chartOptionRejection: EChartOption = { 
    
    // legend:{
    //   selected: {
    //     'Cumulative' : true,
    //     'CurrentPeriod' : true
    //   }
    // },

    tooltip: {
        trigger: 'axis',
        axisPointer: {
            type: 'shadow'
        },
        formatter: function (params, ticket, callback) {
                  
          return params[0].name + "</br>"+params[0].marker+""+params[1].name.toFixed(2)+ "</br>"+params[1].marker+""+params[1].value.toFixed(3)
        }
    },

    yAxis: {
      type: 'value',
      name: '%', 

    }, 
    grid: {
        left: '3%',
        right: '12%',
        bottom: '6%',
        containLabel: true
    },
    xAxis: {
      type: 'category',
      data: [],  
      name: '',    
    }, 
      
    series: [{
      name: 'Cumulative',
      data: [],
      type: 'line',
      itemStyle: {
        color: 'rgb(204, 0, 102)'
      }
    },
    {
      name: 'CurrentPeriod',
      data: [],
      type: 'bar',
      itemStyle: {
        color: 'rgb(0, 102, 102)'
      }
    }
  ],

     dataZoom: [
            {
                type: 'slider',
                show: true,
                start: 0,
                end: 100,                                               
            },
            // {
            //     type: 'inside',
            //     start: 0,
            //     end: 100
            // },
            // {
            //     start:0,
            //     show: true,
            //     yAxisIndex: 0,
            //     filterMode: 'empty',
            //     left: '90%'
            // }
        ],            

  }


  constructor(private qualityService: QualityService) { 


    this.getScreenSize();

    this.chartHeight = this.screenHeight - 300;

  }


  ngOnInit() {

    this.chartInscription = this.qualityService.currentchartModel.subscribe( data=>{
            
      this.renderChart(data);
    
    });
  }
 


  ngOnDestroy(){
    this.chartInscription.unsubscribe();
  }

  renderChart(viewData: ChartViewModel[]){
    
   


      this.viewDataModelRework = viewData == null ? null : viewData[0];

      this.updateOptionRework = {
        xAxis: {
          data: this.viewDataModelRework ? this.viewDataModelRework.Labels : null
        },
        series:[
          {
            data: this.viewDataModelRework?  this.viewDataModelRework.Data[0]  : null
          },
          {
            data: this.viewDataModelRework?  this.viewDataModelRework.Data[1] :  null
          }
        ]
      };

      this.viewDataModelRejection =  viewData == null ? null : viewData[1];

      this.updateOptionRejection = {
        xAxis: {
          data: this.viewDataModelRejection? this.viewDataModelRejection.Labels : null
        },
        series:[
          {
            data: this.viewDataModelRejection?  this.viewDataModelRejection.Data[0] : null
          },
          {
            data: this.viewDataModelRejection?  this.viewDataModelRejection.Data[1] : null
          }
        ]
      };
    
  }

  @HostListener('window:resize', ['$event'])
  getScreenSize(event?) {
        this.screenHeight = window.innerHeight;
        this.screenWidth = window.innerWidth;          
  }


  toggleRework() {
    this.flippedRework= !this.flippedRework;
  }

  toggleRejection() {
    this.flippedRejection = !this.flippedRejection;
  }

  chartClickedRework(e: any): void {
    
     this.emitClickChartRework(this.viewDataModelRework.DetailsDefects[e.dataIndex]);
  }

  chartClickedRejection(e: any): void {
    
    this.emitClickChartRejection(this.viewDataModelRejection.DetailsDefects[e.dataIndex]);
 }

  

  emitClickChartRework(defectHist) {
    this.clickChartRework.emit(defectHist);
    this.flippedRework= !this.flippedRework;
  }

  emitClickChartRejection(defectHist) {
    this.clickChartRejection.emit(defectHist);
    this.flippedRejection = !this.flippedRejection;
  }

}
