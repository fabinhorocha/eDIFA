using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.Services
{
    public interface IProductivityService
    {
        List<IndicatorGroup> GetOverviewReport(int? idEquipment, int? idLine, int? idStationGroup, int? idZone, DateTime startDate, DateTime endDate);

		List<ProductivityData> GetProductivityData(int? idEquipment, int? idLine, int? idStationGroup, int? idZone, DateTime startDate, DateTime endDate);
	}
}