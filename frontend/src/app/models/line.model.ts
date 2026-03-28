import { Station } from './station.model';

export class Line{

    idLine: number;
    Description: string;
    Enabled: boolean;
    Stations: Station[]
}