using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;
using Tenaris.Confab.eDifa.Repositories;

namespace Tenaris.Confab.eDifa.Services
{
    public class InterruptionsService : IInterruptionsService
    {
        IInterruptionsRepository _repo;

        public InterruptionsService(IInterruptionsRepository repo)
        {
            _repo = repo;
        }
        public List<InterruptionHistory> GetInterruptions(int? idEquipment, int? idStationGroup, int? idLine, int? idZone, DateTime startDate, DateTime endDate)
        {
            return _repo.GetInterruptions(idEquipment, idStationGroup, idLine, idZone, startDate, endDate);
        }
    }
}
