using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;
using Tenaris.Confab.eDifa.Repositories;
using Action = Tenaris.Confab.eDifa.Domain.Entities.Action;

namespace Tenaris.Confab.eDifa.Services
{
    public class ActionsService : IActionsService
    {
        IActionsRepository _repo;

        public ActionsService(IActionsRepository repo)
        {
            _repo = repo;
        }
        public bool AddAction(Action action, ref string message)
        {



            
            return _repo.AddAction(action, ref message);
        }

        public bool DelAction(int idAction, ref string message)
        {
            return _repo.DelAction(idAction, ref message);
        }

        public bool AddActionDefect(DefectAction action, ref string message)
        {
            return _repo.AddActionDefect(action, ref message);
        }

        public bool DelActionDefect(int idAction, ref string message)
        {
            return _repo.DelActionDefect(idAction, ref message);
        }

        public List<Action> GetListActions(int? idEquipment, int? idStationGroup, int? idLine, int? idZone, DateTime startDate, DateTime endDate)
        {
            return _repo.GetActions(idEquipment, idStationGroup, idLine, idZone, startDate, endDate);
        }
        public object GetActions(int? idEquipment, int? idStationGroup, int? idLine, int? idZone, DateTime startDate, DateTime endDate)
        {
            try
            {
                var actions = _repo.GetActions(idEquipment, idStationGroup, idLine, idZone, startDate, endDate);

                var statusList = new List<object>();
                statusList.Add(new
                {
                    id = Status.doneOnTime,
                    name = "Concluído no Prazo",
                    type = "bar",
                    stack = "one",
                    color= "rgb(0, 0, 153)",
                    data = new List<int>()
                });
                statusList.Add(new
                {
                    id = Status.doneOnDelay,
                    name = "Concluído fora do Prazo",
                    type = "bar",
                    stack = "one",
                    color = "rgb(255,153,0)",
                    data = new List<int>()
                });
                statusList.Add(new
                {
                    id = Status.pendentOnTime,
                    name = "Pendente no Prazo",
                    type = "bar",
                    stack = "one",
                    color = "rgb(0,153,0)",
                    data = new List<int>()
                });
                statusList.Add(new
                {
                    id = Status.pendentOnDelay,
                    name = "Pendente fora do Prazo",
                    type = "bar",
                    stack = "one",
                    color = "rgb(204, 0, 102)",
                    data = new List<int>()
                });


                return new
                {
                    status = true,
                    result = new
                    {
                        actions,
                        filters = new { users = actions.Select(s=> s.Owner).Distinct(), status = statusList }
                    },
                    message = ""
                };
            }
            catch (Exception ex)
            {

                return new { status = false, result = new { }, message = ex.Message };

            }





        }
    }
}
