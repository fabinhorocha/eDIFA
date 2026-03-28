using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;
using Tenaris.Confab.eDifa.Repositories;

namespace Tenaris.Confab.eDifa.Services
{
    public class QualityService : IQualityService
    {
        IQualityRepository _repo;
        IEquipmentService _equiServ;

        public QualityService(IQualityRepository repo, IEquipmentService equiServ)
        {
            _repo = repo;
            _equiServ = equiServ;
        }

        public  List<object> GetDataQuality(string webSessionId, string webPageId, int pageId, int idIndicator, string analysisPeriod, string dateInitial, string dateEnd, int? shiftNumber = null, decimal? diameter = null, decimal? thickness = null, List<string> grades = null, List<string> batches = null)
        {
            
            var listObj = new List<object>();
            

            object[] idDisplayOption = new object[] { "1", "11", "5", "12", "13" };
            object[] displayOptionValue = new object[] { "1", "31", "7", "Pieces", "0" };
            object[] displayOptionText = new object[] { "Rework Rate", "ScaleDeliveryShiftDate", "Tenaris Class", "Pieces", " - " };



            //ScaleDeliveryShiftDate
            var idFilter = 31;
            _repo.DeleteFilterUserValues(webSessionId, webPageId, idIndicator, pageId, idFilter);            
            _repo.SetFilterUserValues(webSessionId, webPageId, idIndicator, pageId, idFilter, " BETWEEN '" + Convert.ToDateTime(dateInitial).ToString("yyyy-MM-dd") + "' AND '" + Convert.ToDateTime(dateEnd).ToString("yyyy-MM-dd") + "'", "" + dateInitial + " - " + dateEnd + "");


            //Process
            idFilter = 29;
            _repo.DeleteFilterUserValues(webSessionId, webPageId, idIndicator, pageId, idFilter);
            _repo.SetFilterUserValues(webSessionId, webPageId, idIndicator, pageId, idFilter, "=2", "UOE");


            //1° SET DisplayOption
            for (int i = 0; i < idDisplayOption.Length; i++)
            {
                _repo.SetUserDisplayOption(webSessionId, webPageId, idIndicator, pageId, Convert.ToInt32(idDisplayOption[i]), displayOptionValue[i] == null ? null : displayOptionValue[i].ToString(), displayOptionText[i] == null ? null : displayOptionText[i].ToString());
            }

           

            //2° GET Return Data
            DataTable[] DataToDraw = _repo.GetMonthlyDailyGraphFormula(webSessionId, webPageId, idIndicator, pageId, analysisPeriod);
            

            foreach (DataRow row in DataToDraw[0].Rows)
            {

                switch (idIndicator)
                {
                    case 1:
                       
                       
                        var total = DataToDraw[0].Columns.Contains("GR3_Total") ? (row["GR3_Total"] == null || row["GR3_Total"] == DBNull.Value ? 0 : Convert.ToDecimal(row["GR3_Total"])) : 0;

                        listObj.Add(
                            new
                            {
                                Label = DataToDraw[0].Columns.Contains("GroupDescription") ? row["GroupDescription"].ToString() : "",
                                StarDate = DataToDraw[0].Columns.Contains("StartDate") ? row["StartDate"].ToString() : "",
                                EndDate = DataToDraw[0].Columns.Contains("EndDate") ? row["EndDate"].ToString() : "",
                                GroupGraph = DataToDraw[0].Columns.Contains("GroupGraph") ? Convert.ToInt32(row["GroupGraph"]) : 0,
                                Total = total,
                                Budget = DataToDraw[0].Columns.Contains("GRn_Budget") ? (row["GRn_Budget"] == null || row["GRn_Budget"] == DBNull.Value ? 0 : Convert.ToDecimal(row["GRn_Budget"])) : 0,
                                Unknown = DataToDraw[0].Columns.Contains("GR1_") ? (row["GR1_"] == null || row["GR1_"] == DBNull.Value ? 0 : Convert.ToDecimal(row["GR1_"])) : 0,
                                Octg = DataToDraw[0].Columns.Contains("GR1_OCTG") ? (row["GR1_OCTG"] == null || row["GR1_OCTG"] == DBNull.Value ? 0 : Convert.ToDecimal(row["GR1_OCTG"])) : 0,
                                Slp = DataToDraw[0].Columns.Contains("GR1_SLP") ? (row["GR1_SLP"] == null || row["GR1_SLP"] == DBNull.Value ? 0 : Convert.ToDecimal(row["GR1_SLP"])) : 0,
                                Rework = DataToDraw[0].Columns.Contains("GR2_1_Rework") ? (row["GR2_1_Rework"] == null || row["GR2_1_Rework"] == DBNull.Value ? 0 : Convert.ToDecimal(row["GR2_1_Rework"])) : 0,
                                Controlled = DataToDraw[0].Columns.Contains("GR2_2_Controlled") ? row["GR2_2_Controlled"].ToString() : "",                       
                            });
                        break;
                    case 2:

                        total = DataToDraw[0].Columns.Contains("GR3_Total") ? (row["GR3_Total"] == null || row["GR3_Total"] == DBNull.Value ? 0 : Convert.ToDecimal(row["GR3_Total"])) : 0;

                        listObj.Add(
                            new
                            {
                                Label = DataToDraw[0].Columns.Contains("GroupDescription") ? row["GroupDescription"].ToString() : "",
                                StarDate = DataToDraw[0].Columns.Contains("StartDate") ? row["StartDate"].ToString() : "",
                                EndDate = DataToDraw[0].Columns.Contains("EndDate") ? row["EndDate"].ToString() : "",
                                GroupGraph = DataToDraw[0].Columns.Contains("GroupGraph") ? Convert.ToInt32(row["GroupGraph"]) : 0,
                                Total = total,
                                Budget = DataToDraw[0].Columns.Contains("GRn_Budget") ? (row["GRn_Budget"] == null || row["GRn_Budget"] == DBNull.Value ? 0 : Convert.ToDecimal(row["GRn_Budget"])) : 0,
                                Unknown = DataToDraw[0].Columns.Contains("GR1_") ? (row["GR1_"] == null || row["GR1_"] == DBNull.Value ? 0 : Convert.ToDecimal(row["GR1_"])) : 0,
                                Octg = DataToDraw[0].Columns.Contains("GR1_OCTG") ? (row["GR1_OCTG"] == null || row["GR1_OCTG"] == DBNull.Value ? 0 : Convert.ToDecimal(row["GR1_OCTG"])) : 0,
                                Slp = DataToDraw[0].Columns.Contains("GR1_SLP") ? (row["GR1_SLP"] == null || row["GR1_SLP"] == DBNull.Value ? 0 : Convert.ToDecimal(row["GR1_SLP"])) : 0,
                                Scrap = DataToDraw[0].Columns.Contains("GR2_3_Scrap") ? (row["GR2_3_Scrap"] == null || row["GR2_3_Scrap"] == DBNull.Value ? 0 : Convert.ToDecimal(row["GR2_3_Scrap"])) : 0,
                                Downgrade = DataToDraw[0].Columns.Contains("GR2_4_Downgrade") ? (row["GR2_4_Downgrade"] == null || row["GR2_4_Downgrade"] == DBNull.Value ? 0 : Convert.ToDecimal(row["GR2_4_Downgrade"])) : 0,
                                OnHold = DataToDraw[0].Columns.Contains("GR2_5_OnHold") ? (row["GR2_5_OnHold"] == null || row["GR2_5_OnHold"] == DBNull.Value ? 0 : Convert.ToDecimal(row["GR2_5_OnHold"])) : 0,
                                Late = DataToDraw[0].Columns.Contains("GR2_6_Late") ? (row["GR2_6_Late"] == null || row["GR2_6_Late"] == DBNull.Value ? 0 : Convert.ToDecimal(row["GR2_6_Late"])) : 0,
                                Controlled = DataToDraw[0].Columns.Contains("GR2_2_Controlled") ? row["GR2_2_Controlled"].ToString() : ""
                            }
                            );
                        break;
                }


            }


            return listObj;

        }

        public object GetDataDetailsQuality(string webSessionId, string webPageId, int pageId, int idIndicator, string idEquipment, string idStationGroup, string idLine, string idZone, DateTime dateInitial, DateTime dateEnd)
        {

            try
            {
                var listObj = new List<object>();


                object[] idDisplayOption = new object[] { "1", "11", "12", "7", "8", "13" };
                object[] displayOptionValue = new object[] { "1", "31", "Pieces", "-1", false, "0" };
                object[] displayOptionText = new object[] { "Rework Rate", "ScaleDeliveryShiftDate", "Pieces", "-", false, " - " };



                //ScaleDeliveryShiftDate
                var idFilter = 31;
                _repo.DeleteFilterUserValues(webSessionId, webPageId, idIndicator, pageId, idFilter);
                _repo.SetFilterUserValues(webSessionId, webPageId, idIndicator, pageId, idFilter, " BETWEEN '" + dateInitial.ToString("yyyy-MM-dd") + "' AND '" + dateEnd.ToString("yyyy-MM-dd") + "'", "" + dateInitial.ToString("yyyy-MM-dd") + " - " + dateEnd.ToString("yyyy-MM-dd") + "");


                //Process
                idFilter = 29;
                _repo.DeleteFilterUserValues(webSessionId, webPageId, idIndicator, pageId, idFilter);

                if (!String.IsNullOrEmpty(idZone))
                    _repo.SetFilterUserValues(webSessionId, webPageId, idIndicator, pageId, idFilter, $"={idZone}", "");


                //Stations
                idFilter = 22;
                _repo.DeleteFilterUserValues(webSessionId, webPageId, idIndicator, pageId, idFilter);

                if (!String.IsNullOrEmpty(idEquipment) || !String.IsNullOrEmpty(idLine))
                {
                    if (!String.IsNullOrEmpty(idEquipment))
                        _repo.SetFilterUserValues(webSessionId, webPageId, idIndicator, pageId, idFilter, $"='{idEquipment}'", "");
                    else
                    {

                        var equipsQuality = _equiServ.GetEquipmentsQuality(null, Convert.ToInt32(idLine)).Where(w => w != null).ToList();

                        if (equipsQuality.Count > 0)
                        {
                            var equips = String.Join("','", equipsQuality.Select(s => s.codeQuality).Distinct());

                            _repo.SetFilterUserValues(webSessionId, webPageId, idIndicator, pageId, idFilter, $"IN ('{equips}')", "");
                        }



                    }
                }




                //1° SET DisplayOption
                for (int i = 0; i < idDisplayOption.Length; i++)
                {
                    _repo.SetUserDisplayOption(webSessionId, webPageId, idIndicator, pageId, Convert.ToInt32(idDisplayOption[i]), displayOptionValue[i] == null ? null : displayOptionValue[i].ToString(), displayOptionText[i] == null ? null : displayOptionText[i].ToString());
                }



                //2° GET Return Data
                DataTable dataToDraw = _repo.GetPareto(webSessionId, webPageId, idIndicator, pageId);

                var defectsAll = _repo.GetTubesDefect(dateInitial, dateEnd, idIndicator, String.IsNullOrEmpty(idZone) ? null : (int?)Convert.ToInt32(idZone));

                var groupDefects = defectsAll
                .GroupBy(g => new { g.Factory, g.DefectCode, g.DefectDesc})
                .Select(s => new
                {
                    Factory = s.FirstOrDefault().Factory,
                    DefectCode = s.FirstOrDefault().DefectCode,
                    DefectDesc = s.FirstOrDefault().DefectDesc,                    
                    Qty = s.Count(),                    
                    QtyActions = defectsAll.Where(w => w.Factory == s.Key.Factory && w.DefectCode == s.Key.DefectCode && w.Action != null).Count(),                    
                    DetailsDefect = defectsAll.Where(w => w.Factory == s.Key.Factory && w.DefectCode == s.Key.DefectCode).ToList()
                }).Cast<object>().ToList();

                var countTubes = 0;
                foreach (DataRow row in dataToDraw.Rows)
                {

                    if (countTubes == 0)
                    {
                        //Total de Tubos

                        //countTubes = _repo.GetQtyTubes(Convert.ToDateTime(row["StartDate"]), Convert.ToDateTime(row["EndDate"]), null, null, null, null, null);
                    }

                    var groupPareto = dataToDraw.Columns.Contains("GroupPareto") ? row["GroupPareto"].ToString() : "";

                    var groupDefectsByDefect = String.IsNullOrEmpty(groupPareto) ? null :  defectsAll.Where(w=> w.DefectCode == groupPareto)
                      .GroupBy(g => new { g.Factory, g.DefectCode, g.DefectDesc })
                      .Select(s => new
                      {
                          Factory = s.FirstOrDefault().Factory,
                          DefectCode = s.FirstOrDefault().DefectCode,
                          DefectDesc = s.FirstOrDefault().DefectDesc,
                          Qty = s.Count(),
                          QtyActions = defectsAll.Where(w => w.Factory == s.Key.Factory && w.DefectCode == s.Key.DefectCode && w.Action != null).Count(),                          
                          DetailsDefect = defectsAll.Where(w => w.Factory == s.Key.Factory && w.DefectCode == s.Key.DefectCode).ToList()
                      }).Cast<object>().ToList();


                    listObj.Add(
                        new
                        {

                            StarDate = dataToDraw.Columns.Contains("StartDate") ? row["StartDate"].ToString() : "",
                            EndDate = dataToDraw.Columns.Contains("EndDate") ? row["EndDate"].ToString() : "",
                            BudgetStartDate = dataToDraw.Columns.Contains("BudgetStartDate") ? row["BudgetStartDate"].ToString() : "",
                            BudgetEndDate = dataToDraw.Columns.Contains("BudgetEndDate") ? row["BudgetEndDate"].ToString() : "",
                            GroupGraph = dataToDraw.Columns.Contains("GroupGraph") ? Convert.ToInt32(row["GroupGraph"]) : 0,
                            GroupGraphDescription = dataToDraw.Columns.Contains("GroupGraphDescription") ? row["GroupGraphDescription"].ToString() : "",
                            GroupGraphColName = dataToDraw.Columns.Contains("GroupGraphColName") ? row["GroupGraphColName"].ToString() : "",
                            GroupPareto = groupPareto,
                            GroupParetoDescription = dataToDraw.Columns.Contains("GroupParetoDescription") ? row["GroupParetoDescription"].ToString() : "",
                            CurrentPeriodValue = dataToDraw.Columns.Contains("CurrentPeriodValue") ? (row["CurrentPeriodValue"] == null || row["CurrentPeriodValue"] == DBNull.Value ? 0 : Convert.ToDecimal(row["CurrentPeriodValue"])) : 0,
                            BudgetPeriodValue = dataToDraw.Columns.Contains("BudgetPeriodValue") ? (row["BudgetPeriodValue"] == null || row["BudgetPeriodValue"] == DBNull.Value ? 0 : Convert.ToDecimal(row["BudgetPeriodValue"])) : 0,
                            Cumulative = dataToDraw.Columns.Contains("Cumulative") ? (row["Cumulative"] == null || row["Cumulative"] == DBNull.Value ? 0 : Convert.ToDecimal(row["Cumulative"])) : 0,
                            Cumulative100 = dataToDraw.Columns.Contains("Cumulative100") ? (row["Cumulative100"] == null || row["Cumulative100"] == DBNull.Value ? 0 : Convert.ToDecimal(row["Cumulative100"])) : 0,
                            PercTotal = dataToDraw.Columns.Contains("PercTotal") ? (row["PercTotal"] == null || row["PercTotal"] == DBNull.Value ? 0 : Convert.ToDecimal(row["PercTotal"])) : 0,
                            BudgetPercTotal = dataToDraw.Columns.Contains("BudgetPercTotal") ? (row["BudgetPercTotal"] == null || row["BudgetPercTotal"] == DBNull.Value ? 0 : Convert.ToDecimal(row["BudgetPercTotal"])) : 0,
                            Controlled = countTubes,
                            DetailsDefects = groupDefectsByDefect
                        }
                        );


                }

                

                return new { status = true, message = "", result = new { chartDefect = listObj, detailsDefects = groupDefects } };

            }

            catch (Exception ex)
            {

                return new { status = false, message = ex.Message};

            }



           




        }
    }
}
