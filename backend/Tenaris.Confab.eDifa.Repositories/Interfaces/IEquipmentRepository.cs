using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.Repositories
{
    public interface IEquipmentRepository
    {
        List<Zone> GetAllEquipments(int? idEquipment);

        List<StationQuality> GetEquipmentsQuality(int? idEquipment, int ? idLine);
    }
}