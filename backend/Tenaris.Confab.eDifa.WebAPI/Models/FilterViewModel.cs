using System;
using System.Collections.Generic;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.WebAPI.Models
{
    public class FilterViewModel
    {
        public Zone Zone { get; set; }
        public Line Line { get; set; }
        public Station Station { get; set; }
        public Equipment Equipment { get; set; }
        public string StartDate { get; set; }
        public string EndDate { get; set; }
        public string Application { get; set; }
        public double? Diameter { get; set; }
        public string Grade { get; set; }
        public double? Thickness { get; set; }
        public List<QuickAccessViewModel> QuickAccess { get; set; }

        public List<Zone> Zones { get; set; } 

        public UserViewModel User { get; set; }
    }
}