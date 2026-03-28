import { Component, OnInit, Input, ViewChild, OnDestroy, AfterViewInit } from '@angular/core';
import { NbDialogRef } from '@nebular/theme';
import { InterruptionViewModel, Action, IntCode, InterruptionHistory, ActionInterruption } from '../../../../models/interruptions.model';
import { NgbCalendar, NgbDate } from '@ng-bootstrap/ng-bootstrap';
import { Subject } from 'rxjs';
import { DataTableDirective } from 'angular-datatables';
import { InterruptionsService } from '../../interruptions.service';
import { ToasterConfig } from 'angular2-toaster';

import 'style-loader!angular2-toaster/toaster.css';
import {
  NbComponentStatus,
  NbGlobalLogicalPosition,
  NbGlobalPhysicalPosition,
  NbGlobalPosition,
  NbToastrService,
} from '@nebular/theme';
import { UserData, UserViewModel } from '../../../../models/user.model';
import { takeUntil } from 'rxjs/operators';
import { Equipment } from '../../../../models/equipment.model';
import { DecimalPipe } from '@angular/common';
import { isObject } from 'util';


@Component({
  selector: 'edf-dialog',
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.scss']
})
export class DialogComponent implements OnInit, OnDestroy, AfterViewInit {
  
  @Input() interruption: InterruptionViewModel;

  @Input() interruptionHistory: InterruptionHistory;

  @Input() interruptionActions: Action[];

  @ViewChild(DataTableDirective, {static: false}) dtElement: DataTableDirective;

  userInscription: any;

  userModel: UserViewModel;

  config: ToasterConfig;

  dtTrigger: Subject<any> = new Subject();

  destroy$: Subject<void> = new Subject<void>();

  actionViewModel: Action = new Action();

  interruptionsHistory: InterruptionHistory[];
  
  actions: Action[];

  deadLine: NgbDate;

  dtStart: NgbDate;

  actionInscription: any;

  languageTable = {
            
    "emptyTable":   "",
    "loadingRecords": "A carregar...",
    "processing":   "A processar...",
    "lengthMenu":   "Mostrar _MENU_ registos",
    "zeroRecords":  "",
    "info":         "Mostrando de _START_ até _END_ de _TOTAL_ registos",
    "infoEmpty":    "Mostrando de 0 até 0 de 0 registos",
    "infoFiltered": "(filtrado de _MAX_ registos no total)",
    "infoPostFix":  "",
    "search":       "Procurar:",
    "url":          "",
    "paginate": {
        "first":    "Primeiro",
        "previous": "Anterior",
        "next":     "Seguinte",
        "last":     "Último"
    },
    "aria": {
        "sortAscending":  ": Ordenar colunas de forma ascendente",
        "sortDescending": ": Ordenar colunas de forma descendente"
    },
    "buttons": {
      "copy": "Copiar",
      "colvis": "Visualizar colunas",
      "print": "Imprimir",
      "excel": "Excel"
    }
  };
  
  
  dtOptions: DataTables.Settings = {
    
    dom: 'rt',
    
    //ordering: false,

    paging: false,

    pageLength: -1,     

    scrollY: '110px',

    language: this.languageTable
  };

  loading = false;

  constructor(protected ref: NbDialogRef<DialogComponent>, private calendar: NgbCalendar, private interruptionsService: InterruptionsService, private userService: UserData, private toastrService: NbToastrService) {
   
  }

  ngOnInit(){
   

    this.userInscription = this.userService.getCurrrentUser().subscribe(userModel =>{

      this.userModel = userModel;

    },error => {

    });    

    this.showAction(this.interruptionHistory.actionInterruption);
      
  }

  ngAfterViewInit(): void {
    this.dtTrigger.next();      
  }

  ngOnDestroy() {    
    this.dtTrigger.unsubscribe();  
    this.userInscription.unsubscribe();
  }


  filterActions(int: InterruptionHistory[]){

    return  int.filter(f=> f.actionInterruption != null || f.actionInterruption);
  
  }

  cancel() {
    this.ref.close(this.interruption);
    
  }

  submit() {
    
    this.loading = true;    
    this.actionViewModel.idInterruption = this.interruption.intCode.idIntCode;               
    this.actionViewModel.dtDeadLine = new Date(this.deadLine.year, this.deadLine.month -1 , this.deadLine.day);
    this.actionViewModel.auditUser = this.userModel.Login; 
    this.actionViewModel.actionInterruptions = [];
    this.interruptionsHistory.forEach(obj=>{
      let actionInt = new ActionInterruption();
      actionInt.idAction =  this.actionViewModel.idAction;
      actionInt.idInterruptionHistory = obj.idInterruptionHistory;
      actionInt.interruptionHistory = obj;     
      this.actionViewModel.actionInterruptions.push(actionInt);
    });

      this.actionInscription = 
        this.interruptionsService.addAction(this.actionViewModel)
          .subscribe( result => {

            var ret =  result as {action: Action, status: boolean, message: string} 
            this.loading = false;

            if(ret.status){                      
             
              this.interruptionsHistory.forEach(obj=>{

                let intHist = this.interruption.detailsInt.filter(i => i.idInterruptionHistory == obj.idInterruptionHistory)[0];
                if(intHist)
                  intHist.actionInterruption = ret.action.actionInterruptions.filter(f=> f.idInterruptionHistory == obj.idInterruptionHistory)[0];     
                  
                let idActions = Array.from(new Set(this.interruption.detailsInt.filter(f=>f.actionInterruption).map(m=> m.actionInterruption.idAction)));
                this.interruption.qtyActions = idActions.length;

              });                            
             
              this.ref.close(this.interruption);    
            }      
            else{                
                this.showToast("danger","Erro", ret.message);
            }


          }, error => {
            
            this.loading = false;
            this.showToast("danger","Erro", error.message);

        });
  }

  delete() {
    
        if(this.actionViewModel.idAction){
            this.actionInscription = 
            this.interruptionsService.delAction(this.actionViewModel.idAction)
              .subscribe( result => {

                var ret =  result as {status: boolean, message: string} 
                
                this.loading = false;


                if(ret.status){                      
                    this.interruption.detailsInt.filter(f=> f.actionInterruption != null && f.actionInterruption.idAction === this.actionViewModel.idAction)[0].actionInterruption = null;
                    this.showToast("success","Sucesso", "Ação excluída com sucesso !");
                    this.showAction(null);
                }          
                else                   
                    this.showToast("danger","Erro", ret.message);              

              }, error => {
                
                this.loading = false;
                this.showToast("danger","Erro", error.message);

            });
      }      
      else{
        this.loading = false;
        this.showToast("warning","Atenção", "Não existe ação selecionada !");
      }

  }


  private showToast(type: NbComponentStatus, title: string, body: string) {
    const config = {
      status: type,
      destroyByClick: true,
      duration: 4000,
      hasIcon: true,
      position:  NbGlobalPhysicalPosition.TOP_RIGHT,
      preventDuplicates: false,
    };    
       
    this.toastrService.show(
      body,
      title,
      config);
  }

  showAction(ai: ActionInterruption){

    if(ai){
       
            this.actionViewModel.idAction = ai.action.idAction;           
            this.actionViewModel.idInterruption = ai.action.idInterruption;
            this.actionViewModel.Problem = ai.action.Problem;
            this.actionViewModel.actionPlan = ai.action.actionPlan;
            this.actionViewModel.vlTime = ai.action.vlTime;
            this.actionViewModel.Owner = ai.action.Owner;
            this.actionViewModel.dtDeadLine = new Date(ai.action.dtDeadLine);
             this.deadLine = new NgbDate(
              this.actionViewModel.dtDeadLine.getFullYear(), 
              this.actionViewModel.dtDeadLine.getMonth() + 1,
              this.actionViewModel.dtDeadLine.getDate());
           this.actionViewModel.Done = ai.action.Done;
           this.interruptionsHistory =  this.interruption.detailsInt.filter(f=> f.checkAction == true && f.actionInterruption != null && f.actionInterruption.idAction == ai.idAction);                
    }
    else{
        this.actionViewModel = new Action();
        this.actionViewModel.intCode = this.interruption.intCode;        
        this.deadLine = this.calendar.getToday();    
        this.actionViewModel.deadLineStr = this.deadLine.day +'/'+ this.deadLine.month+'/'+this.deadLine.year;
        this.actionViewModel.vlTime = 0;             
        this.interruptionsHistory =  this.interruption.detailsInt.filter(f=> f.checkAction == true && f.actionInterruption == null);  
        this.interruption.detailsInt.filter(f=> f.checkAction == true && f.actionInterruption == null).forEach(obj=>{
          this.actionViewModel.vlTime +=  Math.round((obj.Diff/60)/obj.Equipment.EquipsGroup)
        });
        
    }

  }


  checkAll(e){

     //Marcar ou Desmarcar    
     this.interruption.detailsInt.forEach(obj=>{
      obj.checkAction = e.target.checked;
    })
  
  }

  calcTime(ai: ActionInterruption){

    this.actionViewModel.vlTime = 0;

    if(ai){
      this.interruption.detailsInt.filter(f=> f.checkAction == true && f.actionInterruption != null && f.actionInterruption.idAction == ai.idAction).forEach(obj=>{
        this.actionViewModel.vlTime +=  Math.round((obj.Diff/60)/obj.Equipment.EquipsGroup)
      });
    }
    else{
      this.interruption.detailsInt.filter(f=> f.checkAction == true && f.actionInterruption == null).forEach(obj=>{
        this.actionViewModel.vlTime +=  Math.round((obj.Diff/60)/obj.Equipment.EquipsGroup)
      });
    }
  }
}


