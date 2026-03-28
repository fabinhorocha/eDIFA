import { StationQuality } from './stationquality.model';
import { Zone } from './zone.model';

export class Equipment{

    idEquipment: number;
    Description: string;
    Enabled: boolean;
    stationQuality: StationQuality;
    GroupEquipment: number;
    Zone: Zone;
    EquipsGroup: number;
}