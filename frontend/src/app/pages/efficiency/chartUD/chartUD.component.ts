import { Component, OnInit, Output, Input, EventEmitter, HostListener } from '@angular/core';

import { ChartViewModel } from '../../../models/productivity.model';
import { ProductivityService } from '../../productivity/productivity.service';
import { EChartOption } from 'echarts';
import * as moment from 'moment';


@Component({
  selector: 'edf-chart-ud',
  templateUrl: './chartUD.component.html',
  styleUrls: ['./chartUD.component.scss']
})
export class ChartUDComponent implements OnInit {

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
        
         
          return moment(params[0].axisValueLabel).format('DD/MM/YYYY HH:mm') + 
          "</br> " + params[0].marker + params[0].seriesName + ": " + params[0].value.toFixed(0) +"%"+
          "</br> " + params[1].marker + params[1].seriesName + ": " + params[1].value.toFixed(0) +"%"+
          "</br> " + params[2].marker + params[2].seriesName + ": " + params[2].value.toFixed(0) +"%"    

        }
    },

    xAxis: {
      type: 'category', 
      data: [],
      name: 'Hr',
      axisLabel: {
        formatter: (function(value){
            return moment(value).format('HH:mm');
        })
      }    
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
    dataZoom: [
      {
          type: 'slider',
          show: true,
          start: 0,
          end: 100,  
          labelFormatter: function (value, valueStr) {
            return moment(value).format('HH:mm');
        }                                             
      },     
    ]             

  }


  constructor(private productivityService: ProductivityService) { 


    this.getScreenSize();
    
    this.chartHeight = (this.screenHeight / 2) - 100;

  }

  

  ngOnInit() {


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
          data: this.viewDataModel ? this.viewDataModel.UD : null,
          name: 'UD Real',
          type: 'line',
          Color: '#CC0066'
        }, 
        {
          data: this.viewDataModel ? this.viewDataModel.UDStd : null,
          name: 'UD Standard',
          type: 'line',
          //Color: '#CC0066'
        },
        {
          data: this.viewDataModel ? this.viewDataModel.UDSBStd : null,
          name: 'UD Standard SB',
          type: 'line',
          //Color: '#CC0066'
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

