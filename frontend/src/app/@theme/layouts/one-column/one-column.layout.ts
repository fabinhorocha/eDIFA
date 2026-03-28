import { Component } from '@angular/core';

@Component({
  selector: 'eDifa-one-column-layout',
  styleUrls: ['./one-column.layout.scss'],
  template: `
    <nb-layout windowMode>
      <nb-layout-header fixed>
        <eDifa-header></eDifa-header>
        <eDifa-toggle-settings-button class="position-end expanded">
        
        </eDifa-toggle-settings-button>
      </nb-layout-header>

      <nb-sidebar  start class="menu-sidebar" tag="menu-sidebar" responsive state="expanded">
        <ng-content select="nb-menu">
        </ng-content>        
      </nb-sidebar>

      <nb-sidebar end fixed class="settings-sidebar"  tag="settings-sidebar"  responsive state="collapsed">        
        <eDifa-filter></eDifa-filter>       
      </nb-sidebar>

      <nb-layout-column>
        <ng-content select="router-outlet"></ng-content>
      </nb-layout-column>

      


      <nb-layout-footer fixed>
        <eDifa-footer></eDifa-footer>
      </nb-layout-footer>
    </nb-layout>
    
  `,
})
export class OneColumnLayoutComponent {}
