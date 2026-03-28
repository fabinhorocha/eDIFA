using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;
using Tenaris.Confab.eDifa.Repositories;

namespace Tenaris.Confab.eDifa.Services
{
    public class IndicatorsService : IIndicatorsService
    {
        IIndicatorsRepository _repo;

        public IndicatorsService(IIndicatorsRepository repo)
        {
            _repo = repo;
        }
        public List<Equipment> GetOverviewReport(int? idEquipment, int? idStationGroup, int? idLine, int? idZone, DateTime startDate, DateTime endDate, int? idIndicatorGroup)
        {
            return _repo.GetIndicatorsOverviewReport(idEquipment, idStationGroup, idLine, idZone, startDate, endDate, idIndicatorGroup);
        }
    }
}

