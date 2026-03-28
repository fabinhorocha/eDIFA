using AutoMapper;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using System.Web.Http.Cors;
using Tenaris.Confab.eDifa.Domain.Entities;
using Tenaris.Confab.eDifa.Services;
using Tenaris.Confab.eDifa.WebAPI.Models;
using Action = Tenaris.Confab.eDifa.Domain.Entities.Action;

namespace Tenaris.Confab.eDifa.WebAPI.Controllers
{
    [RoutePrefix("api/Interruptions")]
    public class InterruptionsController : ApiController
    {
        private IMapper _Mapper;
        private IInterruptionsService _interruptionsServ;
        private IActionsService _actionsServ;
        public InterruptionsController(IMapper Mapper, IInterruptionsService interruptionsServ, IActionsService actionsServ)
        {
            _Mapper = Mapper;
           _interruptionsServ = interruptionsServ;
            _actionsServ = actionsServ;
        }

        [Route("GetChartData")]
        public List<object> GetChartData(string equip, string station, string line, string zone, string startDT, string endDT)
        {
            int idEquipment = Convert.ToInt32(equip);
            int idStation = Convert.ToInt32(station);
            int idLine = Convert.ToInt32(line);
            int idZone = Convert.ToInt32(zone);
            DateTime startDate = Convert.ToDateTime(startDT);
            DateTime endDate = Convert.ToDateTime(endDT);

            int? idEquipmentAdjusted = idEquipment == -1 ? (int?)null : idEquipment;
            int? idStationAdjusted = idStation == -1 ? (int?)null : idStation;
            int? idLineAdjusted = idLine == -1 ? (int?)null : idLine;
            int? idZoneAdjusted = idZone == -1 ? (int?)null : idZone;

            if (idEquipment == -1 && idStation != -1 && idStation < 1000)
            {
                idEquipmentAdjusted = idStation;
                idStationAdjusted = null;
            }
            
            var interruptions = _interruptionsServ.GetInterruptions(idEquipmentAdjusted, idStationAdjusted, idLineAdjusted, idZoneAdjusted, startDate, endDate).ToList();
            

            var groupInterruptions = interruptions
                .GroupBy(g => new { g.Equipment.Zone.idZone, g.intCode.idIntCode, g.interruptionGroup.Code })
                .Select(s => new
                {
                    zone = s.FirstOrDefault().Equipment.Zone,
                    intCode = s.FirstOrDefault().intCode,
                    interruptionGroup = s.FirstOrDefault().interruptionGroup,
                    avg = 0,
                    qty = s.Count(),
                    minutes = s.Sum(sm => Math.Round(sm.Diff / 60, 2)),
                    hours = s.Sum(sm => Math.Round((sm.Diff / 60) / 60, 2)),
                    equips = interruptions.Where(w => w.Equipment.Zone.idZone == s.Key.idZone && w.intCode.idIntCode == s.Key.idIntCode && w.interruptionGroup.Code == s.Key.Code).Select(s2=>s2.Equipment.Description).Distinct().ToList(),
                    //qtyEquip = interruptions.Where(w => w.Equipment.Zone.idZone == s.Key.idZone && w.intCode.idIntCode == s.Key.idIntCode && w.interruptionGroup.Code == s.Key.Code).Select(s2 => s2.Equipment.Description).Distinct().Count(),
                    qtyEquip = 
                        interruptions.Where(w => w.Equipment.Zone.idZone == s.Key.idZone && w.intCode.idIntCode == s.Key.idIntCode && w.interruptionGroup.Code == s.Key.Code && w.Equipment.idStationGroup == null).Select(s2 => s2.Equipment).GroupBy(g => new { g.idEquipment, g.EquipsGroup}).Sum(ss => ss.Key.EquipsGroup) +
                        interruptions.Where(w => w.Equipment.Zone.idZone == s.Key.idZone && w.intCode.idIntCode == s.Key.idIntCode && w.interruptionGroup.Code == s.Key.Code && w.Equipment.idStationGroup != null).Select(s2 => s2.Equipment).GroupBy(g => new { g.idStationGroup, g.EquipsGroup }).Sum(ss => ss.Key.EquipsGroup),
                    //minutesEquip = s.Sum(sm => Math.Round((sm.Diff / 60)/ interruptions.Where(w => w.Equipment.Zone.idZone == s.Key.idZone && w.intCode.idIntCode == s.Key.idIntCode && w.interruptionGroup.Code == s.Key.Code).Select(s2 => s2.Equipment.Description).Distinct().Count(), 2)),
                    minutesEquip = s.Sum(sm => Math.Round((sm.Diff / 60) / (interruptions.Where(w => w.Equipment.Zone.idZone == s.Key.idZone && w.intCode.idIntCode == s.Key.idIntCode && w.interruptionGroup.Code == s.Key.Code && w.Equipment.idStationGroup == null).Select(s2 => s2.Equipment).GroupBy(g => new { g.idEquipment, g.EquipsGroup }).Sum(ss => ss.Key.EquipsGroup) +
                        interruptions.Where(w => w.Equipment.Zone.idZone == s.Key.idZone && w.intCode.idIntCode == s.Key.idIntCode && w.interruptionGroup.Code == s.Key.Code && w.Equipment.idStationGroup != null).Select(s2 => s2.Equipment).GroupBy(g => new { g.idStationGroup, g.EquipsGroup }).Sum(ss => ss.Key.EquipsGroup)), 2)),
                    qtyActions = interruptions.Where(i => i.actionInterruption != null && i.intCode.idIntCode == s.Key.idIntCode && i.Equipment.Zone.idZone == s.Key.idZone).Select(ai => ai.actionInterruption.action.idAction).Distinct().Count(),                    
                    detailsInt = interruptions.Where(w => w.Equipment.Zone.idZone == s.Key.idZone && w.intCode.idIntCode == s.Key.idIntCode && w.interruptionGroup.Code == s.Key.Code).ToList(),
                }).Cast<object>().ToList();


            return groupInterruptions;

            


        }

        [HttpPost]
        [Route("AddAction")]
        public object AddAction(Action action)
        {
            var message = "";

            action.dtStart = DateTime.Now;                       
            if (_actionsServ.AddAction(action, ref message))
                return new { status= true, message = "", action };
            else
                return new { status = false, message, action = new { } };
        }

        [HttpDelete]
        [Route("DelAction/{idAction}")]        
        public object DelAction(int idAction)
        {            
            var message = "";
            var status = _actionsServ.DelAction(idAction, ref message);
                                             
            return new { status, message };
        }


        [Route("GetActions")]
        public object GetActions(string equip, string station, string line, string zone, string startDT, string endDT)
        {
            int idEquipment = Convert.ToInt32(equip);
            int idStation = Convert.ToInt32(station);
            int idLine = Convert.ToInt32(line);
            int idZone = Convert.ToInt32(zone);
            DateTime startDate = Convert.ToDateTime(startDT);
            DateTime endDate = Convert.ToDateTime(endDT);

            int? idEquipmentAdjusted = idEquipment == -1 ? (int?)null : idEquipment;
            int? idStationAdjusted = idStation == -1 ? (int?)null : idStation;
            int? idLineAdjusted = idLine == -1 ? (int?)null : idLine;
            int? idZoneAdjusted = idZone == -1 ? (int?)null : idZone;

            if (idEquipment == -1 && idStation != -1 && idStation < 1000)
            {
                idEquipmentAdjusted = idStation;
                idStationAdjusted = null;
            }



            return _actionsServ.GetActions(idEquipmentAdjusted, idStationAdjusted, idLineAdjusted, idZoneAdjusted, startDate, endDate);

                

        }

    }
}
