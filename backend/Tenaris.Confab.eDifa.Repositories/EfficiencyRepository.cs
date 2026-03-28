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
	public class EfficiencyRepository : IEfficiencyRepository
	{
	
		public List<UtilizationData> GetUtilizationDataChart(int? idEquipment, int? idLine, int? idStationGroup, int? idZone, DateTime startDate, DateTime endDate)
		{
			try
			{
				var lookupUtilizationData = new Dictionary<int, UtilizationData>();

				using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEDifa))
				{
				
					return sqlConn.Query<UtilizationData>(
						@"exec [Report].[spEfficiencyOverviewChartData] @idEquipment, @idLine, @idStationGroup, @idZone, @startDate, @endDate",						
						new
						{
							startDate = startDate,
							endDate = endDate,
							idZone = idZone,
							idLine = idLine,
							idStationGroup = idStationGroup,
							idEquipment = idEquipment
						},						
						commandType: CommandType.Text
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
