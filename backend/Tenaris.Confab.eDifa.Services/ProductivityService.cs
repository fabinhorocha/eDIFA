using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;
using Tenaris.Confab.eDifa.Repositories;

namespace Tenaris.Confab.eDifa.Services
{
    public class ProductivityService : IProductivityService
    {
        IProductivityRepository _repo;

        public ProductivityService(IProductivityRepository repo)
        {
            _repo = repo;
        }
        public List<IndicatorGroup> GetOverviewReport(int? idEquipment, int? idLine, int? idStationGroup, int? idZone, DateTime startDate, DateTime endDate)
        {
            return _repo.GetProductivityOverviewReport(idEquipment, idLine, idStationGroup, idZone, startDate, endDate);
        }

		public List<ProductivityData> GetProductivityData(int? idEquipment, int? idStationGroup, int? idLine, int? idZone, DateTime startDate, DateTime endDate)
		{
			return _repo.GetProductivityOverviewDataChart(idEquipment, idLine, idStationGroup, idZone, startDate, endDate);
		}
	}
}
