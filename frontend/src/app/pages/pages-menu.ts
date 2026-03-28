import { NbMenuItem } from '@nebular/theme';

export const MENU_ITEMS: NbMenuItem[] = [
  {
    title: 'Dashboard',
    icon: 'home-outline',
    link: '/pages/dashboard',
    home: true,
  },
  
  {
    title: 'INDICADORES',
    group: true,
  },
  {
    title: 'Produtividade',
    icon: 'layout-outline',
    link: '/pages/productivity', // Carlos H. - 07/04/2020
  },
  {
    title: 'Eficiência',
    icon: 'grid-outline',
    link: '/pages/efficiency',    
  },
  {
    title: 'Interrupções',
    icon: 'stop-circle-outline',    
    children: [
      {
        title: 'Gráfico',
        link: '/pages/interruptions',
      },
      {
        title: 'Visão Detalhada',
        link: '/pages/interruptionsDetails',
      },
       {
         title: 'Ações',
         link: '/pages/actions',
       }      
    ],
  },
  {
    title: 'Qualidade',
    icon: 'keypad-outline',
    link: '/pages/quality', 
  },
  
];
