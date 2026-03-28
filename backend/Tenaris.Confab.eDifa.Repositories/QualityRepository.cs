using Dapper;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.Repositories
{
    public class QualityRepository : IQualityRepository
    {

        public const int DefaultStpTimeOut = 300;
        public const int CriteriaControlled = 4;
        public int DeleteFilterUserValues(string WebSessionId, string WebPageId, int idIndicator, int idPage, int idFilter)
        {
            int ReturnValue = 0;

            try
            {

                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEQuality))
                {

                    ReturnValue = sqlConn.Execute("QualityWeb.DelFilterUserValues @WebSessionId, @WebPageId, @idIndicator, @idPage, @idFilter",
                        new
                        {
                            WebSessionId = WebSessionId,
                            WebPageId = WebPageId,
                            idIndicator = idIndicator,
                            idPage = idPage,
                            idFilter = idFilter
                        });


                }

                    
            }
            catch (Exception ex)
            {
                throw ex;
            }

            return ReturnValue;
        }

        public int SetFilterUserValues(string WebSessionId, string WebPageId, int idIndicator, int idPage, int idFilter, string Expression, string TextToShow)
        {
            int ReturnValue = 0;

            try
            {

                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEQuality))
                {

                    ReturnValue = sqlConn.Execute("QualityWeb.SetFilterUserValues @WebSessionId, @WebPageId, @IdFilter, @idIndicator, @idPage, @Expression, @TextToShow",
                        new
                        {
                            WebSessionId = WebSessionId,
                            WebPageId = WebPageId,
                            idFilter = idFilter,
                            idIndicator = idIndicator,
                            idPage = idPage,
                            Expression = Expression,
                            TextToShow = TextToShow
                        });

                }


            }
            catch (Exception ex)
            {
                throw ex;
            }

            return ReturnValue;
        }

        public int SetUserDisplayOption(string WebSessionId, string WebPageId, int idIndicator, int idPage, int idDisplayOption, string DisplayOptionValue, string DisplayOptionText)
        {
            int ReturnValue = 0;
            try
            {
                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEQuality))
                {

                    ReturnValue = sqlConn.Execute("QualityWeb.SetUserDisplayOption @WebSessionId, @WebPageId, @idIndicator, @idPage, @idDisplayOption, @DisplayOptionValue, @DisplayOptionText",
                        new
                        {
                            WebSessionId = WebSessionId,
                            WebPageId = WebPageId,
                            idIndicator = idIndicator,
                            idPage = idPage,
                            idDisplayOption = idDisplayOption,
                            DisplayOptionValue = DisplayOptionValue,
                            DisplayOptionText = DisplayOptionText
                        });
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }

            return ReturnValue;
        }
        
        public DataTable[] GetMonthlyDailyGraphFormula(string WebSessionId, string WebPageId, int idIndicator, int idPage, string AnalisiPeriod)
        {
            SqlDataAdapter thisAdapter;
            DataSet thisDataSet = new DataSet();
            DataTable[] ReturnTab = new DataTable[0];

            try
            {
                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEQuality))
                {
                    
                    SqlCommand thisCmd = new SqlCommand("QualityWeb.GetMonthlyDailyGraphFormula", sqlConn);
                    thisCmd.CommandTimeout = DefaultStpTimeOut;
                    thisCmd.CommandType = CommandType.StoredProcedure;
                    thisCmd.Parameters.Add(new System.Data.SqlClient.SqlParameter("@WebSessionId", System.Data.SqlDbType.NVarChar));
                    thisCmd.Parameters.Add(new System.Data.SqlClient.SqlParameter("@WebPageId", System.Data.SqlDbType.NVarChar));
                    thisCmd.Parameters.Add(new System.Data.SqlClient.SqlParameter("@idIndicator", System.Data.SqlDbType.Int));
                    thisCmd.Parameters.Add(new System.Data.SqlClient.SqlParameter("@idPage", System.Data.SqlDbType.Int));
                    thisCmd.Parameters.Add(new System.Data.SqlClient.SqlParameter("@AnalisiPeriod", System.Data.SqlDbType.NVarChar));

                    thisCmd.Parameters["@WebSessionId"].Value = WebSessionId;
                    thisCmd.Parameters["@WebPageId"].Value = WebPageId;
                    thisCmd.Parameters["@idIndicator"].Value = idIndicator;
                    thisCmd.Parameters["@idPage"].Value = idPage;
                    thisCmd.Parameters["@AnalisiPeriod"].Value = AnalisiPeriod;

                    thisAdapter = new SqlDataAdapter(thisCmd);
                    thisAdapter.Fill(thisDataSet);
                    ReturnTab = new DataTable[thisDataSet.Tables.Count];
                    thisDataSet.Tables.CopyTo(ReturnTab, 0);
                }

            }
            catch (Exception ex)
            {
                throw new Exception("DataAccess QualityWeb.GetMonthlyDailyGraphFormula  : " + ex.Message);
            }
            

            return ReturnTab;
        }

        public DataTable GetPareto(string WebSessionId, string WebPageId, int idIndicator, int idPage)
        {

            SqlDataAdapter thisAdapter;
            DataSet thisDataSet = new DataSet();
            DataTable[] ReturnTab = new DataTable[0];

            try
            {
                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEQuality))
                {

                    SqlCommand thisCmd = new SqlCommand("QualityWeb.GetPareto", sqlConn);
                    thisCmd.CommandTimeout = DefaultStpTimeOut;
                    thisCmd.CommandType = CommandType.StoredProcedure;
                    thisCmd.Parameters.Add(new System.Data.SqlClient.SqlParameter("@WebSessionId", System.Data.SqlDbType.NVarChar));
                    thisCmd.Parameters.Add(new System.Data.SqlClient.SqlParameter("@WebPageId", System.Data.SqlDbType.NVarChar));
                    thisCmd.Parameters.Add(new System.Data.SqlClient.SqlParameter("@idIndicator", System.Data.SqlDbType.Int));
                    thisCmd.Parameters.Add(new System.Data.SqlClient.SqlParameter("@idPage", System.Data.SqlDbType.Int));                    

                    thisCmd.Parameters["@WebSessionId"].Value = WebSessionId;
                    thisCmd.Parameters["@WebPageId"].Value = WebPageId;
                    thisCmd.Parameters["@idIndicator"].Value = idIndicator;
                    thisCmd.Parameters["@idPage"].Value = idPage;


                    thisAdapter = new SqlDataAdapter(thisCmd);
                    thisAdapter.Fill(thisDataSet);
                    ReturnTab = new DataTable[thisDataSet.Tables.Count];
                    thisDataSet.Tables.CopyTo(ReturnTab, 0);

                    return ReturnTab[0];
                }

            }
            catch (Exception ex)
            {
                throw new Exception("DataAccess QualityWeb.GetPareto  : " + ex.Message);
            }


            
        }

        public int GetQtyTubes(DateTime initialDate, DateTime finalDate, int? shiftNumber, decimal? diameter = null, decimal? thickness = null, List<string> grades = null, List<string> batches = null)
        {
            try
            {
                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEQuality))
                {

                    int criteria = CriteriaControlled;

                    var sql = @"select 
                               count(*)
                            from QualityData.VwSummaryCriteria 
                            where 
                                ScaleDeliveryShiftDate between @initialDate and @finalDate                                                               
                                and idCriteria = @criteria
                                and (@shiftNumber is null or Shift = @shiftNumber)
                                and (@diameter is null or diameter = @diameter)
                                and (@thickness is null or thickness = @thickness)";

                    var where = "";


                    if ((batches == null || batches.Count == 0) && (grades == null || grades.Count == 0))
                        where = @" and (@batches is null) and (@grades is null)";
                    else
                       if ((batches != null && batches.Count > 0) && (grades == null || grades.Count == 0))
                        where = @" and (LotNumber in @batches) and (@grades is null)";
                    else
                         if ((batches == null || batches.Count == 0) && (grades != null && grades.Count > 0))
                        where = @" and (@batches is null) and (steelGrade in @grades)";
                    else
                        where = @" and (LotNumber in @batches) and (steelGrade in @grades)";

                    sql += where;

                    return sqlConn.Query<int>(sql,
                        new
                        {
                            initialDate = initialDate,
                            finalDate = finalDate,
                            shiftNumber = shiftNumber,
                            diameter = diameter,
                            thickness = thickness,
                            grades = grades,
                            batches = batches,
                            criteria = criteria
                        }).Single();

                }
            }
            catch(Exception ex)
            {
                throw ex;
            }
        }

        public List<DefectHistory> GetTubesDefect(DateTime initialDate, DateTime finalDate, int idIndicator, int ? idArea)
        {

            using (SqlConnection conn = new SqlConnection(Properties.Settings.Default.dbConnectionEDifa))
            {
                var listDefects = new List<DefectHistory>();

                var sql = @"exec [eDifa].[GetDataDefects] @dateStart, @dtEnd, @idIndicator, @idArea";                              

                var defects = conn.Query<DefectHistory>(sql,
                    new[]
                        {
                            typeof(DefectHistory),
                            typeof(DefectAction),
                        },
                        obj =>
                        {
                            var defect = obj[0] as DefectHistory;
                            defect.Action = obj[1] as DefectAction;

                            return defect;
                        }
                    ,
                    new
                    {
                        dateStart = initialDate,
                        dtEnd = finalDate,
                        idIndicator = idIndicator,
                        idArea = idArea

                    }, 
                    splitOn: "idAction"


                    ).ToList();



                return defects;

            }
        }

        


    }
}
