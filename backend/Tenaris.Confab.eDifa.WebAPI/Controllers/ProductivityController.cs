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
	[RoutePrefix("api/Productivity")]
	public class ProductivityController : ApiController
	{
		private IMapper _Mapper;
		private IProductivityService _productivityServ;
		private IIndicatorsService _indicatorsServ;

		public ProductivityController(IMapper Mapper, IProductivityService productivityServ, IIndicatorsService indicatorsServ)
		{
			_Mapper = Mapper;
			_productivityServ = productivityServ;
			_indicatorsServ = indicatorsServ;
		}

		[HttpGet]
		[Route("GetOverviewData")]
		//public ProductivityViewModel GetOverviewData(int idEquipment, int idStation, int idLine, int idZone, DateTime startDate, DateTime endDate)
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


			var equipments = _indicatorsServ.GetOverviewReport(idEquipmentAdjusted, idStationAdjusted, idLineAdjusted, idZoneAdjusted, startDate, endDate, (int?)IndicatorGroupType.Productivity);

			var indicatorsViewModel = new IndicatorsViewModel()
			{
				equipmentIndicators = new List<EquipmentViewModel>()
			};

			foreach (Equipment eq in equipments)
			{
				var equipmentIndicators = new EquipmentViewModel()
				{
					Equipment = new Equipment()
					{
						idEquipment = eq.idEquipment,
						Description = eq.Description,
						Enabled = eq.Enabled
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

		[Route("GetProductivityChartData")]
		public List<object> GetProductivityChartData(string equip, string station, string line, string zone, string startDT, string endDT)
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

			var productivityData = _productivityServ.GetProductivityData(idEquipmentAdjusted, idStationAdjusted, idLineAdjusted, idZoneAdjusted, startDate, endDate).ToList();

			return productivityData.Cast<object>().ToList();




		}
	}
}
