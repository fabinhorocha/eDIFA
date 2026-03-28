using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;
using Tenaris.Confab.eDifa.Repositories;

namespace Tenaris.Confab.eDifa.Services
{
    public class EquipmentService : IEquipmentService
    {
        IEquipmentRepository _repo;

        public EquipmentService(IEquipmentRepository repo)
        {
            _repo = repo;
        }
        public List<Zone> GetAllEquipments(int? idEquipment)
        {
            return _repo.GetAllEquipments(idEquipment);
        }

        public List<StationQuality> GetEquipmentsQuality(int? idEquipment, int? idLine)
        {
            return _repo.GetEquipmentsQuality(idEquipment, idLine);
        }
    }
}
