import { Component, OnInit, Input, ViewChild, AfterViewInit, OnDestroy, ViewEncapsulation, ViewChildren, QueryList, ChangeDetectionStrategy } from '@angular/core';
import { DataTableDirective } from 'angular-datatables';
import { Subject } from 'rxjs';
import { InterruptionsService } from '../interruptions.service';
import { NbDialogService, NbActionsComponent, NbComponentStatus, NbGlobalPhysicalPosition, NbToastrService } from '@nebular/theme';
import { DialogComponent } from './dialog/dialog.component';
import { InterruptionHistory, InterruptionViewModel } from '../../../models/interruptions.model';
import { Equipment } from '../../../models/equipment.model';

import 'style-loader!angular2-toaster/toaster.css';

@Component({
  selector: 'edf-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class TableComponent implements  OnInit, AfterViewInit, OnDestroy {
  
  
   
  @ViewChildren(DataTableDirective) dtElements: QueryList<any>;
  
  interruption: InterruptionViewModel;

  dtTrigger: Subject<any> = new Subject();

  dtTriggerDetails: Subject<any> = new Subject();

  viewDataSumary: any[];  

  interruptionInscription: any;

  revealed = false;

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
    },
    "select": {
      "rows": ""
    }
  };
  
  
  dtOptions: DataTables.Settings = {
    
    dom: 'Bfrtp',

    //pageLength: 5,

    select: true,

    paging: false,

    pageLength: -1,     

    scrollY: '280px',
    

    buttons:  {
      buttons:  [             
        'print',
        'excel',      
      ],
      dom: {
        container: {
          className: 'dt-buttons flex-wrap'
        },
        button: {
          className: 'btn btn-outline-dark btn-sm'
        }
      }       
    },
       
    language: this.languageTable,          
    
};



constructor(private interruptionsService: InterruptionsService, private dialogService: NbDialogService, private toastrService: NbToastrService) { 


}

  ngOnInit() {

    this.interruptionInscription = this.interruptionsService.currentinterruptionsModel.subscribe( data=>{
            
        this.viewDataSumary = data;                              

      if(this.dtElements && data){
        this.dtElements.forEach((dtElement: DataTableDirective, index: number) => {         
              dtElement.dtInstance.then((dtInstance: any) => {   
                  this.interruption = null;                   
                  this.revealed = false;
                  dtInstance.destroy(); 
                  switch(index){  
                    case 0:              
                      this.dtTrigger.next();                                                  
                      break;
                    case 1:
                        this.dtTriggerDetails.next();      

                  }
              });         
        });
      }
      
     
    }, error => {                          
      //this.notificationService.setError(error.message);          
    }); 
    

  }

  ngAfterViewInit(): void {
    this.dtTrigger.next();      
    this.dtTriggerDetails.next();
  }

  ngOnDestroy() {    
    this.dtTrigger.unsubscribe();    
    this.dtTriggerDetails.unsubscribe();
    this.interruptionInscription.unsubscribe();
  }

   
  
  showActions(interruptionHistory: InterruptionHistory,  interruption: InterruptionViewModel){    
    
    if(interruptionHistory.checkAction){
      this.dialogService.open(DialogComponent, {
          context: {interruptionHistory: interruptionHistory, interruption: interruption}
      }).onClose.subscribe(interruptionRet => {     
        interruption = interruptionRet;      
      });
    }
    else{
      this.showToast("warning","Atenção", "Não existe interrupção selecionada !");
    }

  }

  
  showDetails(interruption: InterruptionViewModel){
    
   this.toggleView();
        
    this.interruption = interruption;
    
    this.dtElements.forEach((dtElement: DataTableDirective, index: number) => {
      if(index == 1){
        dtElement.dtInstance.then((dtInstance: any) => {
           dtInstance.destroy();                  
            this.dtTriggerDetails.next();                
        });
      }
    });   
  }

  toggleView() {
    this.revealed = !this.revealed;
  }

  
  checkAll(e){

    //Marcar ou Desmarcar    
    this.interruption.detailsInt.forEach(obj=>{
      if(obj.actionInterruption == null)
        obj.checkAction = e.target.checked;
   })
 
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

  

}
