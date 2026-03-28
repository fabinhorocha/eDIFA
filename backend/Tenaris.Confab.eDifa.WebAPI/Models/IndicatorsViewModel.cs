using System;
using System.Collections.Generic;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.WebAPI.Models
{
    public class IndicatorsViewModel
    {
        public List<EquipmentViewModel> equipmentIndicators { get; set; }
    }
    public class EquipmentViewModel
    {
        public Equipment Equipment { get; set;  }
        public Line Line { get; set; }
        public Zone Zone { get; set; }
        public List<IndicatorsGroupDetailModel> groupDetails { get; set; }
    }
    public class IndicatorsGroupDetailModel
    {
        public string GroupDescription { get; set; }
        public QuickAccessViewModel QuickAccess { get; set; }
        public List<IndicatorsItemDetailModel> Details { get; set; }
    }

    public class IndicatorsItemDetailModel
    {
        public string ItemDescription { get; set; }
        public string Unit { get; set; }
        public double Real { get; set; }
        public double Std { get; set; }
        public double Variation { get; set; }
    }

}