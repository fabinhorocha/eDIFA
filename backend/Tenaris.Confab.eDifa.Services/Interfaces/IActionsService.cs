using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;
using Action = Tenaris.Confab.eDifa.Domain.Entities.Action;

namespace Tenaris.Confab.eDifa.Services
{
    public interface IActionsService
    {
        bool AddAction(Action action, ref string message);

        bool DelAction(int idAction, ref string message);


        bool AddActionDefect(DefectAction action, ref string message);

        bool DelActionDefect(int idAction, ref string message);

        List<Action> GetListActions(int? idEquipment, int? idStationGroup, int? idLine, int? idZone, DateTime startDate, DateTime endDate);
        object GetActions(int? idEquipment, int? idStationGroup, int? idLine, int? idZone, DateTime startDate, DateTime endDate);
    }
}
