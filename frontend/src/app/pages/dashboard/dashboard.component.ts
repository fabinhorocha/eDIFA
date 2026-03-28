import {Component, OnInit, OnDestroy} from '@angular/core';
import { NbThemeService } from '@nebular/theme';
import { takeWhile } from 'rxjs/operators' ;
import { FilterViewModel } from '../../models/filter.model';
import { IndicatorsViewModel } from '../../models/indicators.model';
import { FilterService } from '../../@theme/components/filter/filter.service';
import { IndicatorsService } from '../indicators/indicators.service';
import { Router, NavigationExtras } from '@angular/router';
import { Equipment } from '../../models/equipment.model';


interface CardSettings {
  title: string;
  iconClass: string;
  type: string;
}

@Component({
  selector: 'eDifa-dashboard',
  styleUrls: ['./dashboard.component.scss'],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit, OnDestroy {

  filterModel: FilterViewModel;
  dashboardInscription: any;
  filterInscription: any;
  companyOverviewData: IndicatorsViewModel; 


  
  private alive = true;
  

  

  

  constructor(private themeService: NbThemeService,private indicatorsService: IndicatorsService, private filterService: FilterService, private router: Router) {
    
                
  }

  ngOnInit(){
    
    this.filterInscription = this.filterService.currentFilterModel.subscribe( model=>{
      this.filterModel = model;
      if(this.filterModel != null)
        this.fillOverviewReport(this.filterModel);
    }, error => {                          
      //this.notificationService.setError(error.message);          
    });

  }



  ngOnDestroy() {
    this.alive = false;
    this.filterInscription.unsubscribe();
    this.dashboardInscription.unsubscribe();
  }

  
  fillOverviewReport(currentFilter: FilterViewModel){

      var startDate =  currentFilter.StartDate;
      var endDate =  currentFilter.EndDate;
      var zone = currentFilter.Zone ? currentFilter.Zone.idZone.toString() : null;
      var line = currentFilter.Line ? currentFilter.Line.idLine.toString() : null;
      var station = currentFilter.Station ? currentFilter.Station.idStation.toString() : null;
      var equip = currentFilter.Equipment ? currentFilter.Equipment.idEquipment.toString() : null;

      this.dashboardInscription = 
        this.indicatorsService.getOverviewData(equip, station, line, zone, startDate, endDate)
          .subscribe( result => {
            
            this.companyOverviewData = result as IndicatorsViewModel;

            
          }, error => {
           // this.notificationService.setError(error.message);          
          });
  }


  onGoToPage(route: string, equipment: Equipment){
    
      this.setFilterByEquip(equipment);        
      this.router.navigate([route]);
      
  }

  setFilterByEquip(equipment: Equipment){

    this.filterModel.Zones.forEach(z=>{

      z.Lines.forEach(l=>{

        l.Stations.forEach(s=>{

          if(s.Equipments && s.Equipments.length > 0 && equipment.GroupEquipment == 0){          

              var equip = s.Equipments.filter(f=>f.idEquipment === equipment.idEquipment);

              if(equip && equip.length > 0)
              {
                this.filterModel.Zone = z;
                this.filterModel.Line = l;
                this.filterModel.Station = s;
                this.filterModel.Equipment = equip[0];
              }            

          }
          else
          {
            
            if(s.idStation == equipment.idEquipment)
            {
              this.filterModel.Zone = z;
              this.filterModel.Line = l;
              this.filterModel.Station = s;
              this.filterModel.Equipment = null;
            }

          }

        })
      })
    })

    //return filterModel;
  }
}
