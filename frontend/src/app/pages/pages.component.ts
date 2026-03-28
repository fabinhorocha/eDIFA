import { Component } from '@angular/core';

import { MENU_ITEMS } from './pages-menu';

@Component({
  selector: 'eDifa-pages',
  styleUrls: ['pages.component.scss'],
  template: `
    <eDifa-one-column-layout>
      <nb-menu [items]="menu"></nb-menu>
      <router-outlet></router-outlet>
    </eDifa-one-column-layout>
  `,
})
export class PagesComponent {

  menu = MENU_ITEMS;
}
