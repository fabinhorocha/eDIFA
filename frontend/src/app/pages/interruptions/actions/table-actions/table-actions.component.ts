import { Component, OnInit, ViewChildren, QueryList, AfterViewInit, OnDestroy, Input, Output, EventEmitter } from '@angular/core';
import { DataTableDirective } from 'angular-datatables';
import { Subject } from 'rxjs';
import { InterruptionsService } from '../../interruptions.service';
import { InterruptActionViewModel, Action } from '../../../../models/interruptions.model';
import { NbDialogService } from '@nebular/theme';
import { DialogActionsComponent } from './dialog-actions/dialog-actions.component';
import { ignoreElements } from 'rxjs/operators';
import { isFormattedError } from '@angular/compiler';

@Component({
  selector: 'edf-table-actions',
  templateUrl: './table-actions.component.html',
  styleUrls: ['./table-actions.component.scss']
})
export class TableActionsComponent implements OnInit, AfterViewInit, OnDestroy {

  @ViewChildren(DataTableDirective) dtElements: QueryList<any>;  
    
  @Input() StatusLegend: any[];

  @Output() clickTable = new EventEmitter();

  dtTrigger: Subject<any> = new Subject(); 

  viewDataSumary: any[];  

  isReload: boolean = false;

  interruptionRet: any = null;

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



constructor(private interruptionsService: InterruptionsService, private dialogService: NbDialogService) { 


}

  ngOnInit() {

    this.actionInscription = this.interruptionsService.currentActionsModel.subscribe( data=>{                                        

      if(this.dtElements && data){

        if(this.interruptionRet){
          this.viewDataSumary = data.filter((f: { Owner: any; })=> f.Owner === this.interruptionRet.Owner); 
          this.interruptionRet = null;
        }
        else
          this.viewDataSumary = data;

        this.dtElements.forEach((dtElement: DataTableDirective, index: number) => {         
              dtElement.dtInstance.then((dtInstance: any) => {                     
                  dtInstance.destroy(); 
                  switch(index){  
                    case 0:              
                      this.dtTrigger.next();                                                  
                      break;                   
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
  }

  ngOnDestroy() {    
    this.dtTrigger.unsubscribe();        
    this.actionInscription.unsubscribe();
  }
  

  showActions(action: Action){    
    
    this.dialogService.open(DialogActionsComponent, {
      context: {interruptAction: action}
    }).onClose.subscribe(interruptionRet => {
      
      this.interruptionRet = interruptionRet;      
      
      this.toggle();
          
    });

  }

  toggle(){
    this.clickTable.emit();
  }

  



 


}
