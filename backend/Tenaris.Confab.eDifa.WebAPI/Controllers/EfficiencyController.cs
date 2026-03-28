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
	[RoutePrefix("api/Efficiency")]
	public class EfficiencyController : ApiController
	{
		private IMapper _Mapper;
		private IEfficiencyService _efficiencyServ;
		

		public EfficiencyController(IMapper Mapper, IEfficiencyService efficiencyServ)
		{
			_Mapper = Mapper;
			_efficiencyServ = efficiencyServ;			
		}


		[Route("GetUtilizationChartData")]
		public List<UtilizationData> GetUtilizationChartData(string equip, string station, string line, string zone, string startDT, string endDT)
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

			var efficiencyData = _efficiencyServ.GetUtilizationData(idEquipmentAdjusted, idStationAdjusted, idLineAdjusted, idZoneAdjusted, startDate, endDate).ToList();

			return efficiencyData;




		}
	}
}
