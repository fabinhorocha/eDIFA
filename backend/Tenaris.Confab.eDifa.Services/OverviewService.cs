using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;
using Tenaris.Confab.eDifa.Repositories;

namespace Tenaris.Confab.eDifa.Services
{
    public class OverviewService : IOverviewService
    {
        IOverviewRepository _repo;

        public OverviewService(IOverviewRepository repo)
        {
            _repo = repo;
        }
        //public List<IndicatorGroup> GetOverviewReport(int? idEquipment, int? idLine, int? idStationGroup, int? idZone, DateTime startDate, DateTime endDate)
        //{
        //    return _repo.GetOverviewReport(idEquipment, idLine, idStationGroup, idZone, startDate, endDate);
        //}
    }
}
