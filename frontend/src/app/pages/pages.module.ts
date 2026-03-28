import { NgModule } from '@angular/core';
import { DataTablesModule } from 'angular-datatables';
import {
  NbMenuModule,
  NbActionsModule,
  NbButtonModule,
  NbCardModule,
  NbTabsetModule,
  NbUserModule,
  NbRadioModule,
  NbSelectModule,
  NbListModule,
  NbIconModule,
  NbAccordionModule,
  NbTooltipModule,
  NbDialogModule,  
  NbInputModule,
  NbCheckboxModule,
  NbSpinnerModule,
  NbToggleModule
} from '@nebular/theme';

import { ThemeModule } from '../@theme/theme.module';
import { PagesComponent } from './pages.component';
import { PagesRoutingModule } from './pages-routing.module';
import { FormsModule, ReactiveFormsModule  } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IndicatorsComponent } from './indicators/indicators.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { InterruptionsComponent } from './interruptions/interruptions.component';
import { ChartComponent } from './interruptions/chart/chart.component';
import { TableComponent } from './interruptions/table/table.component';
import { InterruptionsDetailsComponent } from './interruptions/interruptions-details.component';
import { DialogComponent } from './interruptions/table/dialog/dialog.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxEchartsModule } from 'ngx-echarts';
// Carlos H. - 07/04/2020
import { ProductivityComponent } from './productivity/productivity.component';
// Carlos H. - 20/04/2020
import { ChartComponentPrd } from './productivity/chartProd/chart.component';
import { ChartComponentEff } from './productivity/chartEffic/chart.component';
// Carlos H. - 23/04/2020
import { UiSwitchModule } from 'ngx-toggle-switch';
import { QualityComponent } from './quality/quality.component';
import { ChartDefectsComponent } from './quality/chart-defects/chart-defects.component';
import { TableReworkComponent } from './quality/table-defects/table-rework.component';
import { TableRejectionComponent } from './quality/table-defects/table-rejection.component';
import { EfficiencyComponent } from './efficiency/efficiency.component';
import { ChartRendComponent } from './efficiency/chartRend/chartRend.component';
import { ChartUDComponent } from './efficiency/chartUD/chartUD.component';
import { FilterService } from '../@theme/components/filter/filter.service';
import { DialogQualityComponent } from './quality/table-defects/dialog/dialog-quality.component';
import { ActionsComponent } from './interruptions/actions/actions.component';
import { ChartActionsComponent } from './interruptions/actions/chart-actions/chart-actions.component';
import { TableActionsComponent } from './interruptions/actions/table-actions/table-actions.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { DialogActionsComponent } from './interruptions/actions/table-actions/dialog-actions/dialog-actions.component';




@NgModule({
  imports: [
    PagesRoutingModule,
    ThemeModule,
    NbMenuModule,        
    NbCardModule,
    NbUserModule,
    NbButtonModule,
    NbTabsetModule,
    NbActionsModule,
    NbRadioModule,
    NbSelectModule,
    NbListModule,
    NbIconModule,
    NbButtonModule,    
    NbAccordionModule,
    NbTooltipModule,
    DataTablesModule,
    NbDialogModule.forChild(),
    NbInputModule,
    NbTooltipModule,
    FormsModule,
    ReactiveFormsModule.withConfig({warnOnNgModelWithFormControl: 'never'}),
    NgbModule,
    NbCheckboxModule,
    NbSpinnerModule,
    NgxEchartsModule,
    // Carlos H. - 23/04/2020
    UiSwitchModule,
    NbToggleModule,
    NgSelectModule
    
  ],
  providers:[FilterService],
  declarations: [
    PagesComponent,
    IndicatorsComponent,
    DashboardComponent,    
    InterruptionsComponent, 
    ChartComponent, 
    TableComponent, 
    InterruptionsDetailsComponent,
    DialogComponent,
    ProductivityComponent,
    // Carlos H. - 20/04/2020
    ChartComponentPrd,
    ChartComponentEff,
    QualityComponent,
    ChartDefectsComponent,
    TableReworkComponent,
    TableRejectionComponent,
    EfficiencyComponent,
    ChartRendComponent,
    ChartUDComponent,
    DialogQualityComponent,
    ActionsComponent,
    ChartActionsComponent,
    TableActionsComponent,
    DialogActionsComponent,
  ],

  entryComponents: [
    DialogComponent,
    DialogQualityComponent,
    DialogActionsComponent
  ],
})
export class PagesModule {
}
