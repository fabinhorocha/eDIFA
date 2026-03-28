using System;
using System.Collections.Generic;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.WebAPI.Models
{
    public class ProductivityViewModel
    {
        public List<ProductivityGroupDetailModel> groupDetails { get; set; }
    }

    public class ProductivityGroupDetailModel
    {
        public string GroupDescription { get; set; }
        public QuickAccessViewModel QuickAccess { get; set; }
        public List<ProductivityItemDetailModel> Details { get; set; }
    }

    public class ProductivityItemDetailModel
    {
        public string ItemDescription { get; set; }
        public double Real { get; set; }
        public double Std { get; set; }
        public double Variation { get; set; }
    }

	public class ProductivityChartDataItem
	{
		public int idEquipment { get; set; }
		public int idZone { get; set; }
		public DateTime? initialDate { get; set; }
		public DateTime? finalDate { get; set; }
		public DateTime? DateProc { get; set; }
		public DateTime Processed { get; set; }
		public double Length { get; set; }
		public int Quantity { get; set; }
		public double Weight { get; set; }
		public double RealTc { get; set; }
		public double StdTc { get; set; }
		public double Perc { get; set; }
		public double UD { get; set; }
		public int STD { get; set; }
		public double PercEqStd { get; set; }
		public int EqZoneSTD { get; set; }
	}
}