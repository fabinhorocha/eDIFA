import { QuickAccessViewModel } from './quickaccess.model';
import { Equipment } from './equipment.model';
import { Zone } from './zone.model';


/*export class ProductivityViewModel{

    zone: Zone;
    avg: number;
    qty: number;
    minutes: number;
    hours: number;
    equips: string[];
    qtyEquip: number;
    minutesEquip: number;
    qtyActions: number;
    detailsInt: ProductivityHistory[];
    
}
*/

export class ChartViewModel {
    idEquipment: number;
    description: string;
    Labels: string[];
    Series: string[];
    Data: number[];
    Qtd: number[];
    Std: number[];
    EqStd: number[];
    Rend: number[];
    UD: number[];
    UDStd: number[];
    UDSBStd: number[];
    Details: ProductivityDataDetail[];
    DetailsUtil: UtilizationDataDetail[];
}


export class ProductivityHistory {
    idEquipment: number;
    description: string;
    idZone: number;
    Zone: string;
    ProductivityDataDetail: ProductivityDataDetail[];
    ChartViewModel: ChartViewModel;
}

export class ProductivityDataDetail {
    DateProc: string;
    Processed: string;
    Length: number;
    Quatity: number;
    Weight: number;
    RealTc: number;
    StdTc: number;
    Effic: number;
    UD: number;
    STD: number;
    EfficEsStd: number;
    EqZoneSTD: number;

}


export class UtilizationDataDetail {
    idEquipment: number;        
    Date: Date;    
    UD: number;
    UDStd: number;
    UDSBStd: number;    
}

