import { Component, OnInit, Output, EventEmitter, OnDestroy, HostListener } from '@angular/core';
// import { ChartType, ChartDataSets, ChartOptions } from 'chart.js';
// import { Label, Color, BaseChartDirective } from 'ng2-charts';
// import * as pluginDataLabels from 'chartjs-plugin-datalabels';
import { ChartViewModel, InterruptionHistory } from '../../../models/interruptions.model';
import { InterruptionsService } from '../interruptions.service';
import { EChartOption } from 'echarts';



@Component({
  selector: 'edf-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.scss']
})
export class ChartComponent implements OnInit, OnDestroy {

  //@ViewChild(BaseChartDirective, {static: true }) chart: any;

  @Output() selectTypes = new EventEmitter<string[]>();

  @Output() clickChart = new EventEmitter<InterruptionHistory[]>();    

  viewDataModel: ChartViewModel;   

  chartInscription: any;

  selectedTypes: string[];
 
  alive = true;

  screenHeight: number;
  
  screenWidth: number;

  chartHeight: number;

  // barChartPlugins = [pluginDataLabels];

  // chartType: ChartType = 'bar';
  
  // chartLegend = false;

  // chartData: ChartDataSets[] = [ { data: [] }];

  // chartLabels: Label[];
  
  // chartColors: Color[];

  // maxYValue: number = 100;

  // chartOptions: ChartOptions = {
  //   maintainAspectRatio: false,
  //   responsive: true,
        
  //   scales: {
      
  //     xAxes: [{}],
  //     yAxes: [
  //       {
          
  //         id: 'y-axis-0',
  //         position: 'left',
  //         ticks: {     
            
  //         }
          
  //       },
        
  //     ]
  //   },
    
  //   title: {
  //           display: true,
  //           text: 'Interrupções (min)',
  //           position: 'left'

  //       },
  //       hover: {
  //         onHover: function(e) {
  //            var point = this.getElementAtEvent(e);
  //            if (point.length) (e.target as HTMLTextAreaElement).style.cursor = 'pointer';
  //            else (e.target as HTMLTextAreaElement).style.cursor = 'default';
  //         }
  //       },
  //   tooltips:{
  //     enabled: false
  //   },

  //   plugins: {
  //     datalabels: {
  //       formatter: (value, ctx) => {
  //         const label = ctx.chart.data.labels[ctx.dataIndex];
  //         return value.toFixed(2);
  //       },            

  //     },
  //   }
    
  // };

  // BaseChartDirective;

  updateOptions: any;

  chartOption: EChartOption = { 
    
    tooltip: {
        trigger: 'axis',
        axisPointer: {
            type: 'shadow'
        },
        formatter: function (params, ticket, callback) {
        
          return params[0].name + "</br>"+params[0].marker+""+params[0].value.toFixed(2)
        }
    },

    xAxis: {
      type: 'value',
      name: 'Min', 

    }, 
    grid: {
        left: '3%',
        right: '12%',
        bottom: '6%',
        containLabel: true
    },
    yAxis: {
      type: 'category',
      data: [],  
      name: 'Interrupções',    
    }, 
      
    series: [{
      data: [],
      type: 'bar',
    }],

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
                start:50,
                show: true,
                yAxisIndex: 0,
                filterMode: 'empty',
                left: '93%'
            }
        ],            

  }


  constructor(private interruptionsService: InterruptionsService) { 


    this.getScreenSize();

    this.chartHeight = this.screenHeight - 300;

  }

  

  ngOnInit() {


    this.chartInscription = this.interruptionsService.currentchartModel.subscribe( data=>{
      
      
        this.renderChart(data);
      
    });
    

  }


  ngOnDestroy(){
    this.chartInscription.unsubscribe();
  }

  renderChart(viewData: ChartViewModel){
    
    // if(viewData && viewData.Data.length > 0){  
    //   this.chartOptions.scales.yAxes[0].ticks = {
    //     suggestedMax: Math.round((viewData.Data[0][0] * 0.10) + viewData.Data[0][0])
    //   };      
    //   this.chart.refresh();
    // }
    
    this.viewDataModel = viewData;

    this.updateOptions = {
      yAxis: {
        data: this.viewDataModel? this.viewDataModel.Labels : null
      },
      series:[
        {
          data: this.viewDataModel?  this.viewDataModel.Data[0] : null
        }
      ]
    };

    //this.updateOptions.series[0].data = this.viewDataModel?  this.viewDataModel.Data[0] : null;

    // this.chartData = [
    
    //   { 
    //      data: this.viewDataModel?  this.viewDataModel.Data[0] : null, label: this.viewDataModel? this.viewDataModel.Series[0] : null, 
    //      yAxisID: 'y-axis-0' ,
    //       datalabels: {
    //         anchor: 'end',
    //         align: 'end',
		// 				backgroundColor: function(context) {
		// 					return context.dataIndex % 2 ?
		// 						context.dataset.borderColor.toString() :
		// 						'rgba(255, 255, 255, 0.8)';
		// 				},
		// 				borderColor: function(context) {
		// 					return context.dataIndex % 2 ? null : context.dataset.borderColor.toString();
		// 				},
		// 				color: function(context) {
		// 					return context.dataIndex % 2 ? 'white' : context.dataset.borderColor.toString();
		// 				},
		// 				borderWidth: function(context) {
		// 					return context.dataIndex % 2 ? 0 : 1;
		// 				},
						
    //         offset: 8,
    //         listeners: {
    //           click: function(context) {          
    //             this.emitClickChart(this.viewDataModel.Details[context.dataIndex]);
    //           }
    //         }
    //     }
    //   },    
  
      
     
    // ];

    // this.chartLabels = this.viewDataModel? this.viewDataModel.Labels : null;

    // this.chartColors = [
    //   { // green
    //     backgroundColor: 'green',
    //     borderColor: 'green',
    //     pointBackgroundColor: 'green',
    //     pointBorderColor: 'green',
    //     pointHoverBackgroundColor: 'green',
    //     pointHoverBorderColor: 'green'
    //   },
      
    // ];

    

   
          
  }


  changeSelected(e){
    this.emitSelectTypes(e);
  }

  chartClicked(e: any): void {
    // if (e.active.length > 0) {
    // const chart = e.active[0]._chart;
    // const activePoints = chart.getElementAtEvent(e.event);
    //   if ( activePoints.length > 0) {
    //     // get the internal index of slice in pie chart
    //     const clickedElementIndex = activePoints[0]._index;
    //     const label = chart.data.labels[clickedElementIndex];
    //     // get value by index
    //     const value = chart.data.datasets[0].data[clickedElementIndex];
    //     //console.log(clickedElementIndex, label, value)

        
    //     this.emitClickChart(this.viewDataModel.Details[clickedElementIndex]);
    //    // this.fillTable(details);       

    //    // this.flipped = !this.flipped;
        
    //   }
    //  }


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
