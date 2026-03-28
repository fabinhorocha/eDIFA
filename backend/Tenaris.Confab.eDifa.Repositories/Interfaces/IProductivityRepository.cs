using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.Repositories
{
    public interface IProductivityRepository
    {
        List<IndicatorGroup> GetProductivityOverviewReport(int? idEquipment, int? idLine, int? idStationGroup, int? idZone, DateTime startDate, DateTime endDate);

		// Carlos H. - 15/04/2020
		List<ProductivityData> GetProductivityOverviewDataChart(int? idEquipment, int? idLine, int? idStationGroup, int? idZone, DateTime startDate, DateTime endDate);

	}
}
