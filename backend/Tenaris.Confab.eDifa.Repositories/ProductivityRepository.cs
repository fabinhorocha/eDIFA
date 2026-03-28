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
	public class ProductivityRepository : IProductivityRepository
	{
		public List<IndicatorGroup> GetProductivityOverviewReport(int? idEquipment, int? idLine, int? idStationGroup, int? idZone, DateTime startDate, DateTime endDate)
		{
			try
			{
				var lookupGroups = new Dictionary<int, IndicatorGroup>();
				using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEDifa))
				{
					sqlConn.Query<IndicatorGroup>(
						"[Report].[spProductivityOverviewReport]",
						new[]
						{
							typeof(IndicatorGroup),
							typeof(QuickAccess),
							typeof(Indicator)
						},
						obj =>
						{
							IndicatorGroup ig = obj[0] as IndicatorGroup;
							QuickAccess qa = obj[1] as QuickAccess;
							Indicator i = obj[2] as Indicator;

							IndicatorGroup indicatorGroup;

							if (!lookupGroups.TryGetValue(ig.idIndicatorGroup, out indicatorGroup))
							{
								indicatorGroup = ig;
								indicatorGroup.QuickAccess = qa;
								indicatorGroup.Indicators = new List<Indicator>();
								lookupGroups.Add(ig.idIndicatorGroup, indicatorGroup);
							}

							indicatorGroup.Indicators.Add(i);

							return indicatorGroup;
						},
						new
						{
							idEquipment = idEquipment,
							idLine = -1,
							idStationGroup = -1,
							idZone = -1,
							startDate = startDate,
							endDate = endDate
						},
						splitOn: "idIndicatorGroup,idQuickAccess,Tag",
						commandType: CommandType.StoredProcedure
						).ToList();

					return lookupGroups.Values.Cast<IndicatorGroup>().ToList();
				}
			}
			catch (Exception ex)
			{
				throw ex;
			}

		}

		public List<ProductivityData> GetProductivityOverviewDataChart(int? idEquipment, int? idLine, int? idStationGroup, int? idZone, DateTime startDate, DateTime endDate)
		{
			try
			{
				var lookupProductivityData = new Dictionary<int, ProductivityData>();

				using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEDifa))
				{
					sqlConn.Query<ProductivityData>(
						@"exec [Report].[spProductivityOverviewChartData] @idEquipment, @idLine, @idStationGroup, @idZone, @startDate, @endDate",
						new[]
						{
							typeof(ProductivityData) ,
							typeof(ProductivityDataDetail) ,
						},
						obj =>
						{

							ProductivityData p = obj[0] as ProductivityData;
							ProductivityDataDetail d = obj[1] as ProductivityDataDetail;



							ProductivityData productivityData;

							if (!lookupProductivityData.TryGetValue(p.idEquipment, out productivityData))
							{
								productivityData = p;
								productivityData.ProductivityDataDetail = new List<ProductivityDataDetail>()
								{
									d
								};
								lookupProductivityData.Add(p.idEquipment, productivityData);
							}
							else {
								productivityData.ProductivityDataDetail.Add(d);
								lookupProductivityData.Remove(p.idEquipment);
								lookupProductivityData.Add(p.idEquipment, productivityData);
							}



							return productivityData;
						},
						new
						{
							startDate = startDate,
							endDate = endDate,
							idZone = idZone,
							idLine = idLine,
							idStationGroup = idStationGroup,
							idEquipment = idEquipment
						},
						splitOn: "idEquipment, Processed",
						commandType: CommandType.Text
						).ToList();

					return lookupProductivityData.Values.Cast<ProductivityData>().ToList();
					
				}
			}
			catch (Exception ex)
			{
				throw ex;
			}
		}

	}
}
