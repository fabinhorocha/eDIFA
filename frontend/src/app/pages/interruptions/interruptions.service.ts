import { Injectable,EventEmitter  } from '@angular/core';
import { HttpClient, HttpParams  } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Subscription, Subject, BehaviorSubject, Observable } from 'rxjs';
import { ChartViewModel, InterruptionHistory, Action, ChartViewModelAction } from '../../models/interruptions.model';





@Injectable({
  providedIn: 'root'
})
export class InterruptionsService {



  interruptionsModelSubject = new BehaviorSubject<any>(null);
  currentinterruptionsModel = this.interruptionsModelSubject.asObservable();

  actionsModelSubject = new BehaviorSubject<any>(null);
  currentActionsModel = this.actionsModelSubject.asObservable();

  chartModelSubject = new BehaviorSubject<any>(null);
  currentchartModel = this.chartModelSubject.asObservable();

  chartActionModelSubject = new BehaviorSubject<any>(null);
  currentChartActionModel = this.chartActionModelSubject.asObservable();


  constructor(private http:HttpClient) { }

  getChartData(Equipment: string, Station: string, Line: string, Zone: string, startDate: string, endDate: string){

    let parameters = new HttpParams({
        fromObject: {
            equip: Equipment == null || Equipment == ''? '-1' :  Equipment,
            station: Station == null || Station == ''? '-1' :  Station,
            line: Line == null || Line == ''? '-1' :  Line,
            zone:  Zone == null || Zone == ''? '-1' :  Zone,
            startDT: startDate,
            endDT: endDate
        }
      });

    return this.http.get(environment.apiUrl + '/Interruptions/GetChartData', {params: parameters});
  }


  getActions(Equipment: string, Station: string, Line: string, Zone: string, startDate: string, endDate: string){

    let parameters = new HttpParams({
        fromObject: {
            equip: Equipment == null || Equipment == ''? '-1' :  Equipment,
            station: Station == null || Station == ''? '-1' :  Station,
            line: Line == null || Line == ''? '-1' :  Line,
            zone:  Zone == null || Zone == ''? '-1' :  Zone,
            startDT: startDate,
            endDT: endDate
        }
      });

    return this.http.get(environment.apiUrl + '/Interruptions/GetActions', {params: parameters});
  }

  addAction(action: any){

    return this.http.post(environment.apiUrl + '/Interruptions/AddAction', action);
    
  }

  addActions(action: any){

    return this.http.post(environment.apiUrl + '/Interruptions/AddActions', action);
    
  }

  delAction(idAction: number){
    
    return this.http.delete(environment.apiUrl + `/Interruptions/DelAction/${idAction}`);
    
  }


 sendinterruptionsModel(interruptionsModel: InterruptionHistory[]) {
   this.interruptionsModelSubject.next(interruptionsModel);
 }

 sendChartModel(chartModel: ChartViewModel) {
    this.chartModelSubject.next(chartModel);
  }

  sendActionsModel(actionsModel: Action[]) {
    this.actionsModelSubject.next(actionsModel);
  }

  sendChartActionModel(chartModel: ChartViewModelAction) {
    this.chartActionModelSubject.next(chartModel);
  }

}
