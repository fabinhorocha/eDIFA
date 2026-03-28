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
using System.Security.Cryptography;

namespace Tenaris.Confab.eDifa.WebAPI.Controllers
{
    [RoutePrefix("api/Quality")]
    public class QualityController : ApiController
    {
        private IMapper _Mapper;
        private IQualityService _qualityServ;
        private IActionsService _actionsServ;


        public QualityController(IMapper Mapper, IQualityService qualityServ, IActionsService actionsServ)
        {
            _Mapper = Mapper;
            _qualityServ = qualityServ;
            _actionsServ = actionsServ;
        }


        [HttpGet]
        [Route("GetQualityChartData")]
        public List<object> GetQualityChartData(string webSessionId, string webPageId, int pageId, int idIndicator, string analysisPeriod, string dateInitial, string dateEnd, int? shiftNumber = null)
        {
            //int idEquipment = Convert.ToInt32(equip);
            //int idStation = Convert.ToInt32(station);
            //int idLine = Convert.ToInt32(line);
            //int idZone = Convert.ToInt32(zone);
            //DateTime startDate = Convert.ToDateTime(startDT);
            //DateTime endDate = Convert.ToDateTime(endDT);

            //int? idEquipmentAdjusted = idEquipment == -1 ? (int?)null : idEquipment;
            //int? idStationAdjusted = idStation == -1 ? (int?)null : idStation;
            //int? idLineAdjusted = idLine == -1 ? (int?)null : idLine;
            //int? idZoneAdjusted = idZone == -1 ? (int?)null : idZone;

            //if (idEquipment == -1 && idStation != -1 && idStation < 1000)
            //{
            //	idEquipmentAdjusted = idStation;
            //	idStationAdjusted = null;
            //}

            //var productivityData = _productivityServ.GetProductivityData(idEquipmentAdjusted, idStationAdjusted, idLineAdjusted, idZoneAdjusted, startDate, endDate).ToList();

            //return productivityData.Cast<object>().ToList();

            decimal? diameter = null;
            decimal? thickness = null;
            List<string> grades = null;
            List<string> batches = null;

            return _qualityServ.GetDataQuality(webSessionId, webPageId, pageId, idIndicator, analysisPeriod, dateInitial, dateEnd, shiftNumber, diameter, thickness, grades, batches);




        }

        [HttpGet]
        [Route("GetQualityChartParetoData")]
        public List<object> GetQualityChartParetoData(string webSessionId, string webPageId, int pageId, string equip, string station, string line, string zone, string startDT, string endDT)
        {
            var results = new List<object>();

            DateTime startDate = Convert.ToDateTime(startDT);
            DateTime endDate = Convert.ToDateTime(endDT);

            
            if (String.IsNullOrEmpty(equip) && !String.IsNullOrEmpty(station))
            {
                equip = station;                
            }

            //var productivityData = _productivityServ.GetProductivityData(idEquipmentAdjusted, idStationAdjusted, idLineAdjusted, idZoneAdjusted, startDate, endDate).ToList();

            //return productivityData.Cast<object>().ToList();

            decimal? diameter = null;
            decimal? thickness = null;
            List<string> grades = null;
            List<string> batches = null;           


            //Retrabalho
            results.Add(_qualityServ.GetDataDetailsQuality(webSessionId, webPageId, pageId, 1, equip, station, line, zone, startDate, endDate));

            //Rejeição
            results.Add(_qualityServ.GetDataDetailsQuality(webSessionId, webPageId, pageId, 2, equip, station, line, zone, startDate, endDate));


            return results;

        }

        [HttpGet]
        [Route("GetSession")]
        public object GetSession(int idPage)
        {

            byte[] random = new byte[27];
            RNGCryptoServiceProvider rng = new RNGCryptoServiceProvider();
            rng.GetBytes(random);
            var id =  Convert.ToBase64String(random);

            
            return new
            {
                pageId = idPage,
                webSessionId = id,
                webPageId = 'G' + DateTime.Now.ToOADate().ToString().Replace(",", "").Replace(".", ""),
                analysisPeriod = "M",

            };
        }


        [HttpPost]
        [Route("AddAction")]
        public object AddAction(List<DefectHistory> defects)
        {
            List<string> errors = new List<string>();

            foreach (var i in defects)
            {
                var message = "";
                if (!_actionsServ.AddActionDefect(i.Action, ref message))
                    errors.Add(message);
            }

            return new { defects, errors };
        }

        [HttpDelete]
        [Route("DelAction/{idAction}")]
        public object DelAction(int idAction)
        {
            var message = "";
            var status = _actionsServ.DelActionDefect(idAction, ref message);

            return new { status, message };
        }

    }
}
