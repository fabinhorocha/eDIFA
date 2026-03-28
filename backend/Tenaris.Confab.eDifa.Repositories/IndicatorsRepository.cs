using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Dapper;
using System.Data;
using System.Data.SqlClient;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.Repositories
{
    public class IndicatorsRepository : IIndicatorsRepository
    {
        public List<Equipment> GetIndicatorsOverviewReport(int? idEquipment,  int? idStationGroup, int? idLine, int? idZone, DateTime startDate, DateTime endDate, int? idIndicatorGroup)
        {
            try
            {
                var lookupEquipments = new Dictionary<int, Equipment>();
                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEDifa))
                {
                    sqlConn.Query<IndicatorGroup>(
                        "[Report].[spIndicatorsOverviewReport]",
                        new[]
                        {
                            typeof(Equipment),
                            typeof(Station),
                            typeof(Line),
                            typeof(Zone),
                            typeof(IndicatorGroup),
                            typeof(QuickAccess),
                            typeof(Indicator)
                        },
                        obj =>
                        {
                            Equipment eq = obj[0] as Equipment;
                            Station st = obj[1] as Station;
                            Line ln = obj[2] as Line;
                            Zone zn = obj[3] as Zone;
                            IndicatorGroup ig = obj[4] as IndicatorGroup;
                            QuickAccess qa = obj[5] as QuickAccess;
                            Indicator i = obj[6] as Indicator;

                            Equipment equipment;
                            IndicatorGroup indicatorGroup;

                            if (!lookupEquipments.TryGetValue(eq.idEquipment, out equipment))
                            {
                                equipment = eq;
                                equipment.StationGroup = st;
                                equipment.Line = ln;
                                equipment.Zone = zn;
                                equipment.IndicatorsGroup = new List<IndicatorGroup>();
                                lookupEquipments.Add(eq.idEquipment, equipment);
                            }

                            indicatorGroup = equipment.IndicatorsGroup.Where(x => x.idIndicatorGroup == ig.idIndicatorGroup).FirstOrDefault();
                            if (indicatorGroup == null)
                            {
                                indicatorGroup = ig;
                                indicatorGroup.QuickAccess = qa;
                                indicatorGroup.Indicators = new List<Indicator>();

                                equipment.IndicatorsGroup.Add(indicatorGroup);
                            }

                            indicatorGroup.Indicators.Add(i);                            

                            return indicatorGroup;
                        },
                        new
                        {
                            idEquipment = idEquipment,
                            idLine = idLine,
                            idStationGroup = idStationGroup,
                            idZone = idZone,
                            startDate = startDate,
                            endDate = endDate,
                            idIndicatorGroup = idIndicatorGroup
                        },
                        null,                        
                        true,
                        splitOn: "idEquipment,idStation,idLine,idZone,idIndicatorGroup,idQuickAccess,Tag",
                        240,
                        commandType: CommandType.StoredProcedure
                        
                        ).ToList();

                    return lookupEquipments.Values.Cast<Equipment>().ToList();
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }

        }

    }
}
