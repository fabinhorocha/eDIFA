import { Injectable,EventEmitter  } from '@angular/core';
import { HttpClient, HttpParams  } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Subscription, Subject, BehaviorSubject } from 'rxjs';
import { ChartViewModel } from '../../models/productivity.model';


@Injectable({
  providedIn: 'root'
})
export class ProductivityService {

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
console.log(parameters);
    return this.http.get(environment.apiUrl + '/Productivity/GetProductivityChartData', {params: parameters});
  }



  //sendChartModel(chartModel: ChartViewModel[]) {
   /* if (chartModel != null) {
        this.chartModelProdSubject.next(chartModel[0]);
        this.chartModelEffSubject.next(chartModel[0]);
    }*/
  //}


  

}
