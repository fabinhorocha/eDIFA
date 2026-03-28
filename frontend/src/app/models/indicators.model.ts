import { Equipment } from './equipment.model';
import { Line } from './line.model';
import { Zone } from './zone.model';
import { QuickAccessViewModel } from './quickaccess.model';

export class IndicatorsViewModel{

    equipmentIndicators: EquipmentViewModel[];
    
}

export class EquipmentViewModel{

    Equipment: Equipment;
    Line: Line;
    Zone: Zone;
    groupDetails: IndicatorsGroupDetailModel[]
    
}

export class IndicatorsGroupDetailModel{

    GroupDescription: string;
    QuickAccess: QuickAccessViewModel;    
    Details: IndicatorsItemDetailModel[]
    
}

export class IndicatorsItemDetailModel{

    ItemDescription: string;
    Unit: string;
    Real: Number;
    Std: Number;
    Variation: Number;
   
    
}