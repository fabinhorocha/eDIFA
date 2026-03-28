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
    public class OverviewRepository : IOverviewRepository
    {
        //public List<IndicatorGroup> GetOverviewReport(int? idEquipment, int? idLine, int? idStationGroup, int? idZone, DateTime startDate, DateTime endDate)
        //{
        //    try
        //    {
        //        var lookupGroups = new Dictionary<int, IndicatorGroup>();
        //        using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEDifa))
        //        {
        //            sqlConn.Query<IndicatorGroup>(
        //                "[Report].[spOverviewReport]",
        //                new[]
        //                {
        //                    typeof(IndicatorGroup),
        //                    typeof(QuickAccess),
        //                    typeof(Indicator)
        //                },
        //                obj =>
        //                {
        //                    IndicatorGroup ig = obj[0] as IndicatorGroup;
        //                    QuickAccess qa = obj[1] as QuickAccess;
        //                    Indicator i = obj[2] as Indicator;

        //                    IndicatorGroup indicatorGroup;

        //                    if (!lookupGroups.TryGetValue(ig.idIndicatorGroup, out indicatorGroup))
        //                    {
        //                        indicatorGroup = ig;
        //                        indicatorGroup.QuickAccess = qa;
        //                        indicatorGroup.Indicators = new List<Indicator>();
        //                        lookupGroups.Add(ig.idIndicatorGroup, indicatorGroup);
        //                    }

        //                    indicatorGroup.Indicators.Add(i);

        //                    return indicatorGroup;
        //                },                        
        //                new
        //                {
        //                    idEquipment = idEquipment,
        //                    idLine = -1,
        //                    idStationGroup = -1,
        //                    idZone = -1,
        //                    startDate = startDate,
        //                    endDate = endDate
        //                },
        //                splitOn: "idIndicatorGroup,idQuickAccess,Tag",
        //                commandType: CommandType.StoredProcedure
        //                ).ToList();

        //            return lookupGroups.Values.Cast<IndicatorGroup>().ToList();
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        throw ex;
        //    }

        //}
    }
}

