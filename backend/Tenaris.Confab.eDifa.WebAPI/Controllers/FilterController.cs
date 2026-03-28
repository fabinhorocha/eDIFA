using AutoMapper;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text.RegularExpressions;
using System.Web.Http;
using Tenaris.Confab.eDifa.Domain.Entities;
using Tenaris.Confab.eDifa.Services;
using Tenaris.Confab.eDifa.WebAPI.Models;

namespace Tenaris.Confab.eDifa.WebAPI.Controllers
{
    [RoutePrefix("api/Filter")]
    public class FilterController : ApiController
    {
        private IEquipmentService _equipServ;
        private IMapper _Mapper;

        public FilterController(IMapper Mapper, IEquipmentService equipServ)
        {
            _Mapper = Mapper;
            _equipServ = equipServ;
        }

        [HttpGet]
        [Route("GetFilterModel")]
        public FilterViewModel GetFilterModel()
        {

            var userModel = UserViewModel.GetUser();
            
            var allZones = _equipServ.GetAllEquipments(null);

            var quickAccess = new List<QuickAccessViewModel>()
            {
                new QuickAccessViewModel() { Description = "Produtividade",  Url = "/productivity" },
                new QuickAccessViewModel() { Description = "Eficiência",  Url = "/efficiency" },
                new QuickAccessViewModel() { Description = "Interrupções",  Url = "/interrupts" },
                new QuickAccessViewModel() { Description = "Qualidade",  Url = "/quality" },
            };

            var groupsUserAD = userModel.Groups.Select(s => new { groupAD = $"{s.Domain}\\{s.Name}" }).Select(s2 => s2.groupAD).ToList();

            if (System.Diagnostics.Debugger.IsAttached)
            {
                //testes
                groupsUserAD.Add("CONFAB\\EDIFA_UOE");
                groupsUserAD.Add("TENARIS\\TNS_Edifa_Uoe");
                groupsUserAD.Add("CONFAB\\EDIFA_ERW");
                groupsUserAD.Add("CONFAB\\EDIFA_ROSCAS");
                groupsUserAD.Add("CONFAB\\EDIFA_REV");
                groupsUserAD.Add("TENARIS\\TNS_Edifa_Rev");
                groupsUserAD.Add("CONFAB\\EDIFA_RCON");
                groupsUserAD.Add("CONFAB\\EDIFA_SCON");
            }

            var accessZoneUser = allZones.Where(w => groupsUserAD.Any(w.groupsUserAD.Contains)).ToList();

            if (accessZoneUser == null || accessZoneUser.Count == 0)
                return null;

            else
            {
                var selectedZone = accessZoneUser.Count == allZones.Count ? null :
                    (accessZoneUser.Count > 0 ? accessZoneUser.First() : accessZoneUser.SingleOrDefault());

                return new FilterViewModel()
                {
                    StartDate = DateTime.Now.AddDays(-1).ToString("dd/MM/yyyy"),
                    EndDate = DateTime.Now.AddDays(-1).ToString("dd/MM/yyyy"),
                    Zone = selectedZone,
                    Zones = allZones,
                    QuickAccess = quickAccess,
                    User = userModel
                };
            }
        }

        



    }
}
