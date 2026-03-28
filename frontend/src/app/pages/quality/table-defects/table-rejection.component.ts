import { Component, OnInit, Input, ViewChild, AfterViewInit, OnDestroy, ViewEncapsulation, ViewChildren, QueryList, ChangeDetectionStrategy, HostListener } from '@angular/core';
import { DataTableDirective } from 'angular-datatables';
import { Subject } from 'rxjs';
import { QualityService } from '../quality.service';
import { NbDialogService, NbActionsComponent } from '@nebular/theme';
import { DialogQualityComponent } from './dialog/dialog-quality.component';
import { DefectHistory, DefectViewModel } from '../../../models/quality.model';


@Component({
  selector: 'edf-table-rejection',
  templateUrl: './table-defects.component.html',
  styleUrls: ['./table-defects.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class TableRejectionComponent implements  OnInit, AfterViewInit, OnDestroy {
  
     
  @ViewChildren(DataTableDirective) dtElements: QueryList<any>;
  
  defect: DefectViewModel;

  dtTrigger: Subject<any>  = new Subject();

  dtTriggerDetails: Subject<any>  = new Subject();

  viewDataSumary: any[];  

  defectInscription: any;

  revealed = false;

  screenWidth: number;

  screenHeight: number;
  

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

    scrollY: '200px',
    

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



constructor(private qualityService: QualityService, private dialogService: NbDialogService) { 
  
  this.getScreenSize();
  this.dtOptions.scrollY = (this.screenHeight - 450).toString() + "px";
  
}

  ngOnInit() {

    this.defectInscription = this.qualityService.currentDefectsRejectionModel.subscribe( data=>{
            
        this.viewDataSumary = data;                              

      if(this.dtElements && data){
        this.dtElements.forEach((dtElement: DataTableDirective, index: number) => {  
                
              dtElement.dtInstance.then((dtInstance: any) => {   
                if(index == 0 || index == 1)  {  
                  this.defect = null;                   
                  this.revealed = false;
                  dtInstance.destroy(); 
                  switch(index){  
                    case 0:              
                      this.dtTrigger.next();                                                  
                      break;
                    case 1:
                        this.dtTriggerDetails.next();      

                  }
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
    this.defectInscription.unsubscribe();
    
  }

   
  
  showActions(defect: DefectViewModel, defectDetail: DefectHistory){    
    
    this.dialogService.open(DialogQualityComponent, {
      context: {defect: defect, defectDetail: defectDetail}
    }).onClose.subscribe(result => {
     
      defect = result;

      var qtyActions = defect.DetailsDefect.filter(f=>f.Action).length;
      defect.QtyActions = qtyActions;
      
    });

  }

  
  showDetails(defect: DefectViewModel){
    
   this.toggleView();
        
    this.defect = defect;
    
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


  @HostListener('window:resize', ['$event'])
  getScreenSize(event?) {
        this.screenHeight = window.innerHeight;
        this.screenWidth = window.innerWidth;          
  }

}