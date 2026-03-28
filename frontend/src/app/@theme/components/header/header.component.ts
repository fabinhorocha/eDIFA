import { Component, OnDestroy, OnInit } from '@angular/core';
import { NbMediaBreakpointsService, NbMenuService, NbSidebarService, NbThemeService } from '@nebular/theme';
import { UserData } from '../../../models/user.model';
import { LayoutService } from '../../../@core/utils';
import { map, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { UserViewModel } from '../../../models/user.model';

@Component({
  selector: 'eDifa-header',
  styleUrls: ['./header.component.scss'],
  templateUrl: './header.component.html',
})
export class HeaderComponent implements OnInit, OnDestroy {

  private destroy$: Subject<void> = new Subject<void>();
  userPictureOnly: boolean = false;
  
  userModel: UserViewModel = new UserViewModel();  
  
  userInscription: any;

  themes = [
    {
      value: 'default',
      name: 'Light',
    },
    {
      value: 'dark',
      name: 'Dark',
    },
    {
      value: 'cosmic',
      name: 'Cosmic',
    },
    {
      value: 'corporate',
      name: 'Corporate',
    },
  ];

  currentTheme = 'default';
  

  constructor(private sidebarService: NbSidebarService,
              private menuService: NbMenuService,
              private themeService: NbThemeService,
              private userService: UserData,
              private layoutService: LayoutService,
              private breakpointService: NbMediaBreakpointsService,              
              ) {
  }

   ngOnInit() {
    this.currentTheme = this.themeService.currentTheme;    
   
    this.userInscription = this.userService.getCurrrentUser().subscribe(userModel =>{

      this.userModel = userModel;

      const { xl } = this.breakpointService.getBreakpointsMap();
      this.themeService.onMediaQueryChange()
      .pipe(
        map(([, currentBreakpoint]) => currentBreakpoint.width < xl),
        takeUntil(this.destroy$),
      )
      .subscribe((isLessThanXl: boolean) => this.userPictureOnly = isLessThanXl);

      this.themeService.onThemeChange()
      .pipe(
        map(({ name }) => name),
        takeUntil(this.destroy$),
      )
      .subscribe(themeName => this.currentTheme = themeName);

    } , error => {
      //this.notificationService.setError(error.message);          
    });

    // this.userService.getUser()
    //   .pipe(takeUntil(this.destroy$))
    //   .subscribe((userResult: any) => 
    //     userResult.subscribe(result => {
    //       this.userModel = result as UserViewModel;   
    //       this.userModel.Picture = 'assets/images/male.png'      
    //       this.userService.setCurrentUser(this.userModel);
    //     }, error => {                          
    //       //this.notificationService.setError(error.message);          
    //     })                  
    //   );

    
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();   
    this.userInscription.unSubscribe(); 
  }

  changeTheme(themeName: string) {
    this.themeService.changeTheme(themeName);
  }

  toggleSidebar(): boolean {
    this.sidebarService.toggle(true, 'menu-sidebar');
    this.layoutService.changeLayoutSize();

    return false;
  }

  navigateHome() {
    this.menuService.navigateHome();
    return false;
  }
}
