using System;
using System.Collections.Generic;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.WebAPI.Models
{
    public class OverviewViewModel
    {
        public List<OverviewGroupDetailModel>  groupDetails { get; set; }
    }

    public class OverviewGroupDetailModel
    {
        public string GroupDescription { get; set; }
        public QuickAccessViewModel QuickAccess { get; set; }
        public List <OverviewItemDetailModel> Details { get; set; }
    }

    public class OverviewItemDetailModel
    {
        public string ItemDescription { get; set; }
        public double Real { get; set; }
        public double Std { get; set; }
        public double Variation { get; set; }
    }

}