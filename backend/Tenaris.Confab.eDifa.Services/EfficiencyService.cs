using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;
using Tenaris.Confab.eDifa.Repositories;

namespace Tenaris.Confab.eDifa.Services
{
    public class EfficiencyService : IEfficiencyService
    {
        IEfficiencyRepository _repo;

        public EfficiencyService(IEfficiencyRepository repo)
        {
            _repo = repo;
        }
        
		public List<UtilizationData> GetUtilizationData(int? idEquipment, int? idStationGroup, int? idLine, int? idZone, DateTime startDate, DateTime endDate)
		{

            return _repo.GetUtilizationDataChart(idEquipment, idLine, idStationGroup, idZone, startDate, endDate);

            
		}
	}
}
