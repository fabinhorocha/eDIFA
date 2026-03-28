import { Component, OnInit, Output, Input, EventEmitter, HostListener } from '@angular/core';
// import { ChartType, ChartDataSets, ChartOptions } from 'chart.js';
// import { Label, Color, BaseChartDirective } from 'ng2-charts';
// import * as pluginDataLabels from 'chartjs-plugin-datalabels';
import { ChartViewModel } from '../../../models/productivity.model';
import { ProductivityService } from '../productivity.service';
import { EChartOption } from 'echarts';
import * as moment from 'moment';

@Component({
  selector: 'edf-chart-prd',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.scss']
})
export class ChartComponentPrd implements OnInit {

  @Input() data: ChartViewModel; 

  @Output() selectTypes = new EventEmitter<string[]>();

  //@Output() clickChart = new EventEmitter<ProductivityHistory[]>();
  @Output() clickChart = new EventEmitter<ChartViewModel[]>();

  @Output() initChart = new EventEmitter<ChartViewModel[]>();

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
          "</br> " + params[0].marker + params[0].seriesName + ": " + params[0].value.toFixed(0) +
          "</br> " + params[1].marker + params[1].seriesName + ": " + params[1].value.toFixed(0) +
          "</br> " + params[2].marker + params[2].seriesName + ": " + params[2].value.toFixed(0)         
      }
    },

    xAxis: {
      type: 'category',
      
      name: 'Hr',
      data: [],
      axisLabel: {
        formatter: (function(value){
            return moment(value).format('HH:mm');
        })
      }
    },
    grid: {
      left: '7%',
      right: '8%',
      bottom: '6%',
      containLabel: true
    },
    yAxis: {
      //type: 'category',
      //data: [],
      //type: 'value',
      name: 'Peças',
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
    ]           


  }


  constructor(private productivityService: ProductivityService) {


    this.getScreenSize();

    //this.chartHeight = this.screenHeight - 300;
    this.chartHeight = this.screenHeight / 2 ;

  }



  ngOnInit() {


    //this.chartInscription = this.productivityService.currentchartModel.subscribe(data => {
      
      this.renderChart(this.data);

    //});

  }


  /*ngOnDestroy() {
    this.chartInscription.unsubscribe();
  }*/

  renderChart(viewData: ChartViewModel) {


    this.viewDataModel = viewData;
 
    this.updateOptions = {
      xAxis: {
        data: this.viewDataModel ? this.viewDataModel.Labels : null, rotate: 90 /*,
        Labels: this.viewDataModel ? this.viewDataModel.Data : null*/
      },
      series: [
        {
          data: this.viewDataModel ? this.viewDataModel.Qtd : null,
          name: 'Produzido',
          type: 'bar',
          color: '#000099'
        },
        {
          data: this.viewDataModel ? this.viewDataModel.Std : null,
          name: 'Standard',
          type: 'line',
          color: '#336633'
        },
        {
          data: this.viewDataModel ? this.viewDataModel.EqStd : null,
          name: 'Std Gargalo',
          type: 'line',
          color: '#660066'
        }        

      ]
    };

  }


  changeSelected(e) {
    this.emitSelectTypes(e);
  }

  chartClicked(e: any): void {
    this.emitClickChart(this.viewDataModel.Details[e.dataIndex]);
  }

  oninitchart(e){
    console.log('Executou');
    let temp = e;
    console.log(e);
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
