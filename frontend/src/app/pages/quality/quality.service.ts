import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { BehaviorSubject } from 'rxjs';
import { Session } from '../../models/session.model';
import { DefectHistory } from '../../models/quality.model';

@Injectable({
  providedIn: 'root'
})
export class QualityService {



  chartModelSubject = new BehaviorSubject<any[]>(null);
  currentchartModel = this.chartModelSubject.asObservable();

  defectsReworkModelSubject = new BehaviorSubject<any[]>(null);
  currentDefectsReworkModel = this.defectsReworkModelSubject.asObservable();

  defectsRejectionModelSubject = new BehaviorSubject<any[]>(null);
  currentDefectsRejectionModel = this.defectsRejectionModelSubject.asObservable();
  
  constructor(private http:HttpClient) { }

  getQualityChartParetoData(Session: Session, Indicator: number, Equipment: string, Station: string, Line: string, Zone: string, startDate: string, endDate: string){


    let parameters = new HttpParams({
      fromObject: {
        webSessionId: Session.webSessionId,
        webPageId: Session.webPageId,
        pageId: Session.pageId.toString(),
        idIndicator: Indicator.toString(),
        equip: Equipment,
        station: Station ,
        line: Line,
        zone: Zone,
        startDT: startDate,
        endDT: endDate
      }
    });

    return this.http.get(environment.apiUrl + '/Quality/GetQualityChartParetoData', {params: parameters});
  }


  getSession(idPage: number){

    let parameters = new HttpParams({
      fromObject: {
        idPage: idPage.toString(),       
      }
    });
    return this.http.get(environment.apiUrl + '/Quality/GetSession', {params: parameters});

  }

  addAction(action: any){

    return this.http.post(environment.apiUrl + '/Quality/AddAction', action);
    
  }

  delAction(idAction: number){
    
    return this.http.delete(environment.apiUrl + `/Quality/DelAction/${idAction}`);
    
  }

  sendDefectsReworkModel(defectsModel: DefectHistory[]) {
    this.defectsReworkModelSubject.next(defectsModel);
  }

  sendDefectsRejectionModel(defectsModel: DefectHistory[]) {
    this.defectsRejectionModelSubject.next(defectsModel);
  }
 
  sendChartModel(chartModel: any[]) {
   this.chartModelSubject.next(chartModel);
 }

}
