using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Dapper;
using System.Data.SqlClient;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.Repositories
{
    public class EquipmentRepository : IEquipmentRepository
    {
        public List<Zone> GetAllEquipments(int? idEquipment)
        {
            try
            {
                var lookupZones = new Dictionary<int, Zone>();
                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEDifa))
                {

                    sqlConn.Query<Zone>(@"
                       exec Common.GetEquipments @idEquipment"
                        ,
                        new[]
                        {
                            typeof(Zone),
                            typeof(Line),
                            typeof(Station),
                            typeof(Equipment),
                            typeof(StationQuality)
                        },
                        obj =>
                        {
                            Zone z = obj[0] as Zone;
                            Line l = obj[1] as Line;
                            Station s = obj[2] as Station;
                            Equipment e = obj[3] as Equipment;
                            StationQuality q = obj[4] as StationQuality;

                            Zone zone;
                            Line line;
                            Station station;
                            Equipment equipment;

                            if (!lookupZones.TryGetValue(z.idZone, out zone))
                            {
                                zone = z;
                                zone.Lines = new List<Line>();
                                lookupZones.Add(z.idZone, zone);
                            }

                            if (zone.groupsUserAD == null)
                                zone.groupsUserAD = new List<string>();

                            if (!zone.groupsUserAD.Contains(z.groupUserAD))
                                zone.groupsUserAD.Add(z.groupUserAD);

                            line = zone.Lines.Where(x => x.idLine == l.idLine).FirstOrDefault();
                            if (line == null)
                            {
                                line = l;
                                //line.Zone = zone;
                                line.Stations = new List<Station>();
                                zone.Lines.Add(line);
                            }

                            station = line.Stations.Where(x => x.idStation == s.idStation).FirstOrDefault();
                            if (station == null)
                            {
                                station = s;

                                if (q != null)
                                {
                                    station.stationQuality = q;
                                    station.stationQuality.idStation = s.idStation;
                                }

                                station.Equipments = new List<Equipment>();
                                line.Stations.Add(station);
                            }

                            if (e != null)
                            {
                                equipment = station.Equipments.Where(x => x.idEquipment == e.idEquipment).FirstOrDefault();
                                if (equipment == null)
                                {
                                    equipment = e;

                                    if(q != null)
                                    equipment.stationQuality = q;
                                    
                                    station.Equipments.Add(equipment);
                                }
                            }

                            return zone;
                        },
                        new
                        {
                            idEquipment = idEquipment,
                        },                        
                        splitOn: "idZone,idLine,idStation,idEquipment,idStation"
                        ).AsQueryable();

                    return lookupZones.Values.Cast<Zone>().ToList();
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }

        }


        public List<StationQuality> GetEquipmentsQuality(int? idEquipment, int? idLine)
        {
            try
            {
                var lookupZones = new Dictionary<int, Zone>();
                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEDifa))
                {

                    return sqlConn.Query(@"
                       exec Common.GetEquipments @idEquipment, @idLine"
                        ,
                        new[]
                        {
                            typeof(Zone),
                            typeof(Line),
                            typeof(Station),
                            typeof(Equipment),
                            typeof(StationQuality)
                        },
                        obj =>
                        {
                            
                            return obj[4] as StationQuality;
                        },
                        new
                        {
                            idEquipment = idEquipment,
                            idLine = idLine
                        },
                        splitOn: "idZone,idLine,idStation,idEquipment,idStation"
                        ).ToList();
                    
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }

        }
    }
}
