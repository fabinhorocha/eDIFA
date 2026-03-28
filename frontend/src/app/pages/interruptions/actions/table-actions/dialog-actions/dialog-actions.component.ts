import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { NbDialogRef, NbToastrService, NbComponentStatus, NbGlobalPhysicalPosition } from '@nebular/theme';
import { NgbCalendar, NgbDate } from '@ng-bootstrap/ng-bootstrap';
import { InterruptionsService } from '../../../interruptions.service';
import { UserData, UserViewModel } from '../../../../../models/user.model';
import { Action, ActionInterruption } from '../../../../../models/interruptions.model';
import { Equipment } from '../../../../../models/equipment.model';
import { DataTableDirective } from 'angular-datatables';
import { Subject } from 'rxjs';

@Component({
  selector: 'edf-dialog-actions',
  templateUrl: './dialog-actions.component.html',
  styleUrls: ['./dialog-actions.component.scss']
})
export class DialogActionsComponent implements OnInit, OnDestroy {

  userInscription: any;
  actionInscription: any;
  userModel: UserViewModel;
  interruptAction: Action;
  loading = false;
  deadLine: NgbDate;

  
  dtTrigger: Subject<any> = new Subject();
  
  @ViewChild(DataTableDirective, {static: false}) dtElement: DataTableDirective;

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
  
  constructor(protected ref: NbDialogRef<DialogActionsComponent>, private calendar: NgbCalendar, private interruptionsService: InterruptionsService, private userService: UserData, private toastrService: NbToastrService) { }

  ngOnInit() {

    this.userInscription = this.userService.getCurrrentUser().subscribe(userModel =>{

      this.userModel = userModel;

    },error => {

    });

    this.showAction(this.interruptAction);

  }

  ngAfterViewInit(): void {
    this.dtTrigger.next();      
  }


  ngOnDestroy() {      
    this.dtTrigger.unsubscribe();     
    this.userInscription.unsubscribe();
    //this.actionInscription.unsubscribe();

  }

  cancel() {
    this.ref.close(this.interruptAction);
    
  }

  submit() {
    
    this.loading = true;

    
    this.interruptAction.dtDeadLine = new Date(this.deadLine.year, this.deadLine.month -1 , this.deadLine.day);    
    this.interruptAction.auditUser = this.userModel.Login;
           

    this.actionInscription = 
      this.interruptionsService.addAction(this.interruptAction)
        .subscribe( result => {

          var ret =  result as {status: boolean, message: string, action: any} 
          
          this.loading = false;


          if(ret.status)  { 
         
              this.interruptAction.dtStart = ret.action.dtStart;
              this.interruptAction.dtDeadLine = ret.action.dtDeadLine;
              this.interruptAction.Problem = ret.action.Problem;
              this.interruptAction.actionPlan = ret.action.actionPlan;
              this.interruptAction.vlTime = ret.action.vlTime;
              this.interruptAction.Done = ret.action.Done;
              this.interruptAction.Owner = ret.action.Owner;
              

              this.ref.close(this.interruptAction);          
          }
          else              
              this.showToast("danger","Erro", ret.message);
          

        }, error => {
          
          this.loading = false;
          this.showToast("danger","Erro", error.message);

      });    

  }

  delete() {
    
    
        this.actionInscription = 
        this.interruptionsService.delAction(this.interruptAction.idAction)
          .subscribe( result => {

            var ret =  result as {status: boolean, message: string} 
            
            this.loading = false;

            if(ret.status){                                      
                this.showToast("success","Sucesso", "Ação excluída com sucesso !");
                this.ref.close(null);                  
            }          
            else                   
                this.showToast("danger","Erro", ret.message);
            

          }, error => {
            
            this.loading = false;
            this.showToast("danger","Erro", error.message);

        });
         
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


  showAction(i: Action){
       
    this.interruptAction = i;                         
    let date = new Date(this.interruptAction.dtDeadLine);
    this.deadLine = new NgbDate(
      date.getFullYear(), 
      date.getMonth() + 1,
      date.getDate());  
      

  }

  calcTime(){
    this.interruptAction.vlTime = 0;
    this.interruptAction.actionInterruptions.filter(f=> f.interruptionHistory.checkAction == true ).forEach(obj=>{
      this.interruptAction.vlTime +=  Math.round((obj.interruptionHistory.Diff/60)/obj.interruptionHistory.Equipment.EquipsGroup)
    });
  }

 
}
