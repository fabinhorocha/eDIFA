import { Injectable } from '@angular/core';
import { HttpClient, HttpParams  } from '@angular/common/http';
import { environment } from '../../../environments/environment';



@Injectable({
  providedIn: 'root'
})
export class IndicatorsService {

  constructor(private http:HttpClient) { }

  getOverviewData(Equipment: string, Station: string, Line: string, Zone: string, startDate: string, endDate: string){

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

    return this.http.get(environment.apiUrl + '/Indicators/GetOverviewData', {params: parameters});
  }

}
