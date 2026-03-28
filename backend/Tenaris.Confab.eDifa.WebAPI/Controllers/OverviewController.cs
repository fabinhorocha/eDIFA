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
    [RoutePrefix("api/Overview")]
    public class OverviewController : ApiController
    {
        private IMapper _Mapper;
        private IOverviewService _overviewServ;

        public OverviewController(IMapper Mapper, IOverviewService overviewServ)
        {
            _Mapper = Mapper;
            _overviewServ = overviewServ;
        }

        [HttpGet]
        [Route("GetOverviewData")]
        public OverviewViewModel GetOverviewData(int idEquipment, int idStation, int idLine, int idZone, DateTime startDate, DateTime endDate)
        {
            //if (idEquipment == -1) idEquipment = 0;
            //var indicators = _overviewServ.GetOverviewReport(idEquipment, null, null, null, startDate, endDate);

            var overview = new OverviewViewModel();

            //overview.groupDetails = new List<OverviewGroupDetailModel>();
            //foreach (IndicatorGroup ig in indicators)
            //{
            //    var groupDetail = new OverviewGroupDetailModel()
            //    {
            //        GroupDescription = ig.Description,
            //        QuickAccess = new QuickAccessViewModel()
            //        {
            //            Description = ig.QuickAccess.Description,
            //            Url = ig.QuickAccess.Url
            //        },
            //        Details = ig.Indicators.Select(x => new OverviewItemDetailModel() { ItemDescription = x.Description, Real = x.Acc, Std = x.Std, Variation = x.Delta }).ToList()
            //    };

            //    overview.groupDetails.Add(groupDetail);
            //}

            return overview;
        }
    }
}
