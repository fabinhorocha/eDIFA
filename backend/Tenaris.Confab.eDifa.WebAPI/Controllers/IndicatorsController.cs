using AutoMapper;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using Tenaris.Confab.eDifa.Domain.Entities;
using Tenaris.Confab.eDifa.Services;
using Tenaris.Confab.eDifa.WebAPI.Models;

namespace Tenaris.Confab.eDifa.WebAPI.Controllers
{
    [RoutePrefix("api/Indicators")]
    public class IndicatorsController : ApiController
    {
        private IMapper _Mapper;
        private IIndicatorsService _indicatorsServ;

        public IndicatorsController(IMapper Mapper, IIndicatorsService indicatorsServ)
        {
            _Mapper = Mapper;
            _indicatorsServ = indicatorsServ;
        }

        [HttpGet]
        [Route("GetOverviewData")]
        public IndicatorsViewModel GetOverviewData(string equip, string station, string line, string zone, string startDT, string endDT)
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

            var equipments = _indicatorsServ.GetOverviewReport(idEquipmentAdjusted, idStationAdjusted, idLineAdjusted, idZoneAdjusted, startDate, endDate, null);                         
      

            var indicatorsViewModel = new IndicatorsViewModel()
            {
                equipmentIndicators = new List<EquipmentViewModel>()
            };

            
               
            if(idEquipmentAdjusted != null)
                equipments = equipments.Where(w => w.GroupEquipment == 0).ToList();
            else
                equipments = equipments.Where(w => w.GroupEquipment == 1 || w.StationGroup == null).ToList();



            foreach (Equipment eq in equipments)
             {


                
                var equipmentIndicators = new EquipmentViewModel()
                {
                    Equipment = new Equipment()
                    {
                        idEquipment = eq.idEquipment,
                        Description = eq.Description,
                        Enabled = eq.Enabled,
                        GroupEquipment = eq.GroupEquipment
                    },
                    Line = eq.Line,
                    Zone = eq.Zone,
                    groupDetails = new List<IndicatorsGroupDetailModel>()
                };

                foreach (IndicatorGroup ig in eq.IndicatorsGroup)
                {
                    var groupDetail = new IndicatorsGroupDetailModel()
                    {
                        GroupDescription = ig.Description,
                        QuickAccess = new QuickAccessViewModel()
                        {
                            Description = ig.QuickAccess.Description,
                            Url = ig.QuickAccess.Url
                        },
                        Details = ig.Indicators.Select(x => new IndicatorsItemDetailModel { ItemDescription = x.Description, Unit = x.Unit, Real = x.Acc, Std = x.Std, Variation = x.Delta }).ToList()
                    };

                    equipmentIndicators.groupDetails.Add(groupDetail);
                }

                indicatorsViewModel.equipmentIndicators.Add(equipmentIndicators);
            }

            return indicatorsViewModel;
        }

    }
}
