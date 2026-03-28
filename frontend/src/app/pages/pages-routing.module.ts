import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { PagesComponent } from './pages.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { InterruptionsComponent } from './interruptions/interruptions.component';
import { InterruptionsDetailsComponent } from './interruptions/interruptions-details.component';
// Carlos H. - 07/04/2020
import { ProductivityComponent } from './productivity/productivity.component';
import { QualityComponent } from './quality/quality.component';
import { EfficiencyComponent } from './efficiency/efficiency.component';
import { ActionsComponent } from './interruptions/actions/actions.component';


const routes: Routes = [{
  path: '',
  component: PagesComponent,
  children: [
    {
      path: 'dashboard',
      component: DashboardComponent,
    },  
    {
      path: 'interruptions',
      component: InterruptionsComponent
    }, 
    {
      path: 'interruptions/:id',
      component: InterruptionsComponent
    },
    {
      path: 'interruptionsDetails',
      component: InterruptionsDetailsComponent
    },   
    {
      path: 'actions',
      component: ActionsComponent
    },     
   
    {
      path: 'productivity',
      component: ProductivityComponent
    },  
    {
      path: 'productivity/:id',
      component: ProductivityComponent
    }, 
    {
      path: 'efficiency',
      component: EfficiencyComponent
    },  
    
    {
      path: 'quality',
      component: QualityComponent
    },  
    {
      path: '',
      redirectTo: 'dashboard',
      pathMatch: 'full',
    }
    
  ],
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {
}
