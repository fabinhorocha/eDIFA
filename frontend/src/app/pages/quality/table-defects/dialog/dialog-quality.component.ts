
import { Component, OnInit, Input, ViewChild, OnDestroy, AfterViewInit } from '@angular/core';
import { NbDialogRef } from '@nebular/theme';
import { DefectViewModel, DefectAction, DefectHistory } from '../../../../models/quality.model';
import { NgbCalendar, NgbDate } from '@ng-bootstrap/ng-bootstrap';
import { Subject } from 'rxjs';
import { DataTableDirective } from 'angular-datatables';
import { QualityService } from '../../quality.service';
import { ToasterConfig } from 'angular2-toaster';

import 'style-loader!angular2-toaster/toaster.css';
import {
  NbComponentStatus,  
  NbGlobalPhysicalPosition,  
  NbToastrService,
} from '@nebular/theme';
import { UserData, UserViewModel } from '../../../../models/user.model';


@Component({
  selector: 'edf-dialog-quality',
  templateUrl: './dialog-quality.component.html',
  styleUrls: ['./dialog-quality.component.scss']
})
export class DialogQualityComponent implements OnInit, OnDestroy, AfterViewInit {
  
  @Input() defect: DefectViewModel;

  @Input()defectDetail: DefectHistory;

  @ViewChild(DataTableDirective, {static: false}) dtElement: DataTableDirective;

  userInscription: any;

  userModel: UserViewModel;

  config: ToasterConfig;

  dtTrigger: Subject<any> = new Subject();

  destroy$: Subject<void> = new Subject<void>();

  actionViewModel: DefectAction = new DefectAction();

  deadLine: NgbDate;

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

    scrollY: '200px',

    language: this.languageTable
  };

  loading = false;

  constructor(protected ref: NbDialogRef<DialogQualityComponent>, private calendar: NgbCalendar, private defectService: QualityService, private userService: UserData, private toastrService: NbToastrService) {
   
  }

  ngOnInit(){
   
    //this.userModel  = this.userService.getCurrrentUser();

    this.userInscription = this.userService.getCurrrentUser().subscribe(userModel =>{

      this.userModel = userModel;

    },error => {

    });

    this.showAction(this.defectDetail);
   
  }

  ngAfterViewInit(): void {
    this.dtTrigger.next();      
  }

  ngOnDestroy() {    
    this.dtTrigger.unsubscribe();  
    this.userInscription.unsubscribe();

  }

  cancel() {
    this.ref.close(this.defect);
    
  }

  submit() {
    
    this.loading = true;

    var defs = this.defect.DetailsDefect.filter(f=> f.CheckAction === true);
    
    if(defs.length > 0){
      var actions = [];

      defs.forEach(obj=>{

        if(obj.Action == null)
          obj.Action = new DefectAction();
        
        obj.Action.Factory = obj.Factory;
        obj.Action.Station = obj.Station;        
        obj.Action.DefectCode = obj.DefectCode;
        obj.Action.DefectDesc = obj.DefectDesc;
        obj.Action.Problem = this.actionViewModel.Problem;
        obj.Action.ActionPlan = this.actionViewModel.ActionPlan;
        obj.Action.Owner = this.actionViewModel.Owner;
        obj.Action.VlTime = this.actionViewModel.VlTime;
        obj.Action.DtStart = obj.DateDefect;
        obj.Action.DtDeadLine = new Date(this.deadLine.year, this.deadLine.month -1 , this.deadLine.day);
        obj.Action.AuditUser = this.userModel.Login;   
        obj.Action.Done = this.actionViewModel.Done;     

      });

      this.actionInscription = 
        this.defectService.addAction(defs)
          .subscribe( result => {

            var ret =  result as {defects: DefectHistory[], errors: []} 

            if(ret.defects.length > 0){
                ret.defects.forEach(obj=>{
                  this.defect.DetailsDefect.filter(f=> f.Station === obj.Station && f.Factory === obj.Factory && f.DefectCode === obj.DefectCode && f.DateDefect === obj.DateDefect)[0].Action = obj.Action;
                });
            }

            this.loading = false;


            if(ret.errors.length == 0)                      
                this.ref.close(this.defect);          
            else{

                var message ="";
                ret.errors.forEach(erro=>{
                  message+= erro + "\n";
                })
                this.showToast("danger","Erro", message);
            }


          }, error => {
            
            this.loading = false;
            this.showToast("danger","Erro", error.message);

        });
      }
      else
        this.showToast("warning","Atenção", "Não existem defeitos selecionadas !");

  }

  delete() {
    
        if(this.actionViewModel.IdAction){
            this.actionInscription = 
            this.defectService.delAction(this.actionViewModel.IdAction)
              .subscribe( result => {

                var ret =  result as {status: boolean, message: string} 
                
                this.loading = false;


                if(ret.status){                      
                    this.defect.DetailsDefect.filter(f=> f.Action != null && f.Action.IdAction === this.actionViewModel.IdAction)[0].Action = null;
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
      else
        this.showToast("warning","Atenção", "Não existe ação selecionada !");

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

  showAction(i: DefectHistory ){


    //Desmarcar todos os itens selecionados anteriormente
    this.defect.DetailsDefect.forEach(obj=>{
      obj.CheckAction = false;
    })

    if(i){
         
        i.CheckAction = true;

        if(i.Action){        
            this.actionViewModel.IdAction = i.Action.IdAction;
            this.actionViewModel.Factory = i.Action.Factory;
            this.actionViewModel.Station = i.Action.Station;            
            this.actionViewModel.DefectCode = i.Action.DefectCode;
            this.actionViewModel.DefectDesc = i.Action.DefectDesc;
            this.actionViewModel.Problem = i.Action.Problem;
            this.actionViewModel.ActionPlan = i.Action.ActionPlan;
            this.actionViewModel.VlTime = i.Action.VlTime;
            this.actionViewModel.Owner = i.Action.Owner;
            this.actionViewModel.DtDeadLine = new Date(i.Action.DtDeadLine);
            this.actionViewModel.DtStart = new Date(i.Action.DtStart);
            this.deadLine = new NgbDate(
              this.actionViewModel.DtDeadLine.getFullYear(), 
              this.actionViewModel.DtDeadLine.getMonth() + 1,
              this.actionViewModel.DtDeadLine.getDate());
            this.actionViewModel.Done = i.Action.Done;
        }
        else{
          this.actionViewModel = new DefectAction();
          this.actionViewModel.Factory = i.Factory;
          this.actionViewModel.Station = i.Station;
          this.actionViewModel.DefectCode = i.DefectCode;
          this.actionViewModel.DefectDesc = i.DefectDesc;
          this.deadLine = this.calendar.getToday();    
          this.actionViewModel.DeadLineStr = this.deadLine.day +'/'+ this.deadLine.month+'/'+this.deadLine.year;
          this.actionViewModel.VlTime = 0;
      }
        
    }
    else{
        this.actionViewModel = new DefectAction();
       
        this.deadLine = this.calendar.getToday();    
        this.actionViewModel.DeadLineStr = this.deadLine.day +'/'+ this.deadLine.month+'/'+this.deadLine.year;
        this.actionViewModel.VlTime = 0;
    }

  }

  checkAll(e){

     //Marcar ou Desmarcar    
     this.defect.DetailsDefect.forEach(obj=>{
      obj.CheckAction = e.target.checked;
    })
  

  }
}


