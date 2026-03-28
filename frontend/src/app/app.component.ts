/**
 * @license
 * Copyright Akveo. All Rights Reserved.
 * Licensed under the MIT License. See License.txt in the project root for license information.
 */
import { Component, OnInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from './@core/utils/analytics.service';
import { NgSelectConfig } from '@ng-select/ng-select';



@Component({
  selector: 'eDifa-app',
  template: '<router-outlet></router-outlet>',
})
export class AppComponent implements OnInit {

  
  constructor(private analytics: AnalyticsService, private config: NgSelectConfig) {
  }

  ngOnInit(): void {
    this.analytics.trackPageViews();         
    this.config.notFoundText = 'Não existem itens';
    this.config.clearAllText = "Limpar"
  }

 
}
