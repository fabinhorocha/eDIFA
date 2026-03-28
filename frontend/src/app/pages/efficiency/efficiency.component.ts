import { Component, OnInit, Output, Input, EventEmitter, ChangeDetectorRef, destroyPlatform } from '@angular/core';
import { ChartViewModel, ProductivityHistory, UtilizationDataDetail } from '../../models/productivity.model';
import { FilterViewModel } from '../../models/filter.model';
import { ProductivityService } from '../productivity/productivity.service';
import { FilterService } from '../../@theme/components/filter/filter.service';
import { Subscription, Observable, timer } from 'rxjs';
import * as moment from 'moment';
import { NgbCalendar, NgbDate } from '@ng-bootstrap/ng-bootstrap';
import { EfficiencyService } from './efficiency.service';


@Component({
  selector: 'edf-efficiency',
  templateUrl: './efficiency.component.html',
  styleUrls: ['./efficiency.component.scss']
})


export class EfficiencyComponent implements OnInit {

  // Implementação do timer
  private subscription: Subscription;
  @Output() TimerExpired: EventEmitter<any> = new EventEmitter<any>();
  @Input() SearchDate: moment.Moment = moment();
  @Input() ElapsTime: number = 3;
  searchEndDate: moment.Moment;
  remainingTime: number;
  minutes: number;
  seconds: any;
  everySecond: Observable<number> = timer(0, 1000);
  actualDt: NgbDate = this.calendar.getNext(this.calendar.getToday(), 'd', 0);

  filterModel: FilterViewModel;

  tableInscription: any;
  tableUtilInscription: any;
  filterInscription: any;

  productivityData: ProductivityHistory[];


  alive = true;

  online = true;

  chartViewPrdData: ChartViewModel;
  chartViewEffData: ChartViewModel;
  
  

  
  constructor(private productivityService: ProductivityService, private efficiencyService: EfficiencyService, private filterService: FilterService, 
    private ref: ChangeDetectorRef, private calendar: NgbCalendar) { 
    this.searchEndDate = this.SearchDate.add(this.ElapsTime, "minutes");
  }

  ngOnInit() {

   

    this.filterInscription = this.filterService.currentFilterModel.subscribe(model => {
      this.filterModel = model;    

      if (this.filterModel != null) {
        this.getData(this.filterModel);
      }

    }, error => {
      //this.notificationService.setError(error.message);          
    });

    // Implementação do timer
    this.subscription = this.everySecond.subscribe((seconds) => {
      var currentTime: moment.Moment = moment();
      this.remainingTime = this.searchEndDate.diff(currentTime)
      this.remainingTime = this.remainingTime / 1000;
      if (this.remainingTime <= 0) {
        this.SearchDate = moment();
        this.searchEndDate = this.SearchDate.add(this.ElapsTime, "minutes");
        this.TimerExpired.emit();
        if(this.online) {
          this.getData(this.filterModel);
        }
      }
      else {
        this.minutes = Math.floor(this.remainingTime / 60);
        let sec = Math.floor(this.remainingTime - this.minutes * 60);
        this.seconds = (sec < 10) ? '0'+sec.toString() : sec.toString();
      }
      this.ref.markForCheck()
    })


   
  }


  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    this.filterInscription.unsubscribe();
    this.tableInscription.unsubscribe();
    this.tableUtilInscription.unsubscribe();
  }

 

  getData(currentFilter: FilterViewModel) {

    
    if (currentFilter.StartDateNgb != this.actualDt || currentFilter.EndDateNgb != this.actualDt) {
        this.online = false;
    }
    var startDate = currentFilter.StartDate;
    var endDate = currentFilter.EndDate;
    var zone = currentFilter.Zone ? currentFilter.Zone.idZone.toString() : null;
    var line = currentFilter.Line ? currentFilter.Line.idLine.toString() : null;
    var station = currentFilter.Station ? currentFilter.Station.idStation.toString() : null;
    var equip = currentFilter.Equipment ? currentFilter.Equipment.idEquipment.toString() : null;
    this.productivityData = [];

    this.tableInscription = 
      this.productivityService.getChartData(equip, station, line, zone, startDate, endDate)
        .subscribe(result => {
          let productivityData = result as ProductivityHistory[];

          this.getUtilization(productivityData, equip, station, line, zone, startDate, endDate);

        }, error => {
          console.log('ERROR');
          // this.notificationService.setError(error.message);          
        });
        
  }

  fillChartData(dataDetails: any[], utilizationDataDetail: UtilizationDataDetail[]) {


    let chartDetails = [];

    dataDetails.forEach(function (p){
      let chartViewModel = new ChartViewModel();
      let labels = [];
      let data = [];
      let qtd = [];
      let std = [];
      let eqStd = [];
      let rend = [];
      let ud = [];
      let udStd = [];
      let udSBStd = [];
      let details = [];
      let stdAnt = 0;
      let eqStdAnt = 0;
      p.ProductivityDataDetail.forEach(function (det){

        let dataProc = new Date(`${det.DateProc} ${det.Processed}`);

        var utilData = utilizationDataDetail.filter(function(data){           
          var date = new Date(data.Date)
          return date.toString() == dataProc.toString() && data.idEquipment == p.idEquipment; 
        })[0];

        labels.push(dataProc);

        qtd.push(det.Quantity);


        if (det.STD > 0) {
          std.push(det.STD);
          stdAnt = det.STD;
        } 
        else std.push(stdAnt);

        if (det.EqZoneSTD > 0) {
          eqStd.push(det.EqZoneSTD);
          eqStdAnt = det.EqZoneSTD;
        } 
        else eqStd.push(eqStdAnt);

        rend.push(det.Effic);
        ud.push(utilData.UD);
        udStd.push(utilData.UDStd);
        udSBStd.push(utilData.UDSBStd);
        
        details.push(det);
      });
      chartViewModel.idEquipment = p.idEquipment;
      chartViewModel.description = p.Description; 
      chartViewModel.Labels = labels; 
      chartViewModel.Data = data;
      chartViewModel.Qtd = qtd;
      chartViewModel.Std = std;
      chartViewModel.EqStd = eqStd;
      chartViewModel.Rend = rend;
      chartViewModel.UD = ud;
      chartViewModel.UDStd = udStd;
      chartViewModel.UDSBStd = udSBStd;
      chartViewModel.Details = details;
      chartDetails.push(chartViewModel);
      p.chartDetails = chartViewModel;

      
    });


    

  }

  fillChart(chartModel: ChartViewModel[]) {

    this.chartViewPrdData = new ChartViewModel();
    this.chartViewEffData = new ChartViewModel();
    
  }

  getUtilization(productivityData: ProductivityHistory[], equip: string, station: string, line: string, zone: string, startDate: string, endDate: string){

    this.tableUtilInscription = this.efficiencyService.getChartData(equip, station, line, zone, startDate, endDate)
        .subscribe(result => {

          this.productivityData = productivityData;
          var utilizationDataDetail = result as UtilizationDataDetail[];

          this.fillChartData(this.productivityData, utilizationDataDetail);

        }, error => {
          console.log('ERROR');
          // this.notificationService.setError(error.message);          
        });
  }

  onChange(e: any): void {
    this.online = !this.online;
    if (this.online){

      this.SearchDate = moment();
      this.searchEndDate = this.SearchDate.add(this.ElapsTime, "minutes");
      this.TimerExpired.emit();

      this.filterModel.StartDate =  this.actualDt.day + '/' + this.actualDt.month + '/' + this.actualDt.year;
      this.filterModel.EndDate =  this.actualDt.day + '/' + this.actualDt.month + '/' + this.actualDt.year;
      
      this.filterModel.StartDateNgb =  this.actualDt;      
      this.filterModel.EndDateNgb =   this.actualDt;          

            
      this.getData(this.filterModel);

    }
  }
}

