import { Component, OnInit, Output, Input, EventEmitter, HostListener } from '@angular/core';
// import { ChartType, ChartDataSets, ChartOptions } from 'chart.js';
// import { Label, Color, BaseChartDirective } from 'ng2-charts';
// import * as pluginDataLabels from 'chartjs-plugin-datalabels';
import { ChartViewModel } from '../../../models/productivity.model';
import { ProductivityService } from '../productivity.service';
import { EChartOption } from 'echarts';



@Component({
  selector: 'edf-chart-eff',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.scss']
})
export class ChartComponentEff implements OnInit {

  @Input() data: ChartViewModel; 

  @Output() selectTypes = new EventEmitter<string[]>();

  @Output() clickChart = new EventEmitter<ChartViewModel[]>();    

  viewDataModel: ChartViewModel;   

  chartInscription: any;

  selectedTypes: string[];
 
  alive = true;

  screenHeight: number;
  
  screenWidth: number;

  chartHeight: number;

  updateOptions: any;

  chartOption: EChartOption = { 
    
    tooltip: {
        trigger: 'axis',
        axisPointer: {
            type: 'shadow'
        },
        formatter: function (params, ticket, callback) {
        
          return params[0].name + "</br>" + params[0].marker + "" + params[0].value.toFixed(2)+"%"

        }
    },

    xAxis: {
      type: 'category', 
      data: [],
      name: 'Hr',    
    }, 
    grid: {
        left: '3%',
        right: '8%',
        bottom: '6%',
        containLabel: true
    },
    yAxis: {
      type: 'value',
      //data: [],  
      name: '%',    
    }, 
      
    series: [{
      data: [],
      type: 'bar',
    }],
/*
     dataZoom: [
            {
                type: 'slider',
                show: true,
                start: 0,
                end: 100,                                               
            },
            {
                type: 'inside',
                start: 0,
                end: 100
            },
            {
                start:0,
                show: true,
                yAxisIndex: 0,
                filterMode: 'empty',
                left: '93%'
            }
        ],  */          

  }


  constructor(private productivityService: ProductivityService) { 


    this.getScreenSize();

    //this.chartHeight = this.screenHeight - 300;
    this.chartHeight = this.screenHeight / 2;

  }

  

  ngOnInit() {


    /*this.chartInscription = this.productivityService.currentchartEffModel.subscribe( data=>{

        this.renderChart(data);
      
    });*/
    this.renderChart(this.data);

  }

  renderChart(viewData: ChartViewModel){

    
    this.viewDataModel = viewData;

    this.updateOptions = {
      xAxis: {
        data: this.viewDataModel ? this.viewDataModel.Labels : null, rotate: 90
      },
      series: [
        {
          data: this.viewDataModel ? this.viewDataModel.Rend : null,
          name: 'Rendimento',
          type: 'line',
          Color: '#CC0066'
        }  
      ]
    };
   
          
  }


  changeSelected(e){
    this.emitSelectTypes(e);
  }

  chartClicked(e: any): void {
     this.emitClickChart(this.viewDataModel.Details[e.dataIndex]);
  }

   
  
  emitSelectTypes(types: string[]) {
    this.selectTypes.emit(types);
  }

  emitClickChart(intHist) {
    this.clickChart.emit(intHist);
  }

  @HostListener('window:resize', ['$event'])
    getScreenSize(event?) {
          this.screenHeight = window.innerHeight;
          this.screenWidth = window.innerWidth;          
    }

}
