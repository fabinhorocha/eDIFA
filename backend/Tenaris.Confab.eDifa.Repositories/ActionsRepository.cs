using System;
using System.Collections.Generic;
using Dapper;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;
using Action = Tenaris.Confab.eDifa.Domain.Entities.Action;

namespace Tenaris.Confab.eDifa.Repositories
{
    public class ActionsRepository : IActionsRepository
    {


        public bool AddAction(Action action, ref string message)
        {
            try
            {
                if(action.actionInterruptions.Count == 0)
                {

                    message = "Interrupções inválidas !";

                    return false;
                }


                var lookupActions = new Dictionary<int, Action>();

                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEDifa))
                {


                    var result = sqlConn.Query<int>(@"exec [eDIFA].[AddAction]  @idAction, @idInterruption, @problem, @action, @date, @owner, @user, @time, @deadline, @done",
                                                      new
                                                      {
                                                          idAction = action.idAction,
                                                          idInterruption = action.idInterruption,
                                                          problem = action.Problem,
                                                          action = action.actionPlan,
                                                          date = action.actionInterruptions.Select(s=> s.interruptionHistory).Min(m=> m.Date),
                                                          owner = action.Owner,
                                                          user = action.auditUser,
                                                          time = action.vlTime,
                                                          deadline = action.dtDeadLine,
                                                          done = action.Done

                                                      },
                                                      commandType: CommandType.Text
                                                      ).AsQueryable();

                    if(action.idAction != null)
                        sqlConn.Execute("Delete [eDifa].[ActionInterruption] where idAction = @idAction", new { idAction = action.idAction });


                    action.idAction = result.Single();
                    action.actionInterruptions.ForEach(a => a.idAction = action.idAction);

                    sqlConn.Execute("Insert into [eDifa].[ActionInterruption] (idAction, idInterruptionHistory) values (@idAction, @idInterruptionHistory)", action.actionInterruptions.Where(w=>w.interruptionHistory.checkAction == true).ToList());

               
                    
                    action.actionInterruptions = action.actionInterruptions.Where(w => w.interruptionHistory.checkAction == true).ToList();
                    action.actionInterruptions.ForEach(obj => {
                        obj.idAction = obj.idAction;
                        obj.interruptionHistory = null;
                        obj.action = new Action { 
                            actionPlan = action.actionPlan, 
                            auditInsert = action.auditInsert, 
                            auditUpdate = action.auditUpdate,
                            auditUser = action.auditUser,
                            Done = action.Done,
                            dtDeadLine = action.dtDeadLine,
                            dtEnd = action.dtEnd,
                            dtStart = action.dtStart,
                            idAction = action.idAction,
                            idInterruption= action.idInterruption,
                            intCode = action.intCode,
                            Owner = action.Owner,
                            Problem = action.Problem,
                            Status = action.Status,
                            StatusLegend = action.StatusLegend,
                            vlTime = action.vlTime
                        };
                       
                    });


                    //Deleta ação caso não existam interrupções associaddas
                    if (action.actionInterruptions.Count == 0)
                        DelAction((int)action.idAction, ref message);


                    return true;
                }
            }
            catch (Exception ex)
            {
                message = ex.Message;

                return false;
            }
        }


        private Action GetAction(int idAction, ref string message)
        {
            try
            {
                var lookupActions = new Dictionary<int, Action>();

                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEDifa))
                {


                    sqlConn.Query<Action>(
                         @"Select a.*, ai.*, i.* from [eDifa].[Action] a 
                                inner join [eDifa].[ActionInterruption] ai on ai.idAction = a.idAction
                                inner join [CFBAUTOTFC].[TFCWelded2].[dbo].intCode i on i.[idIntCode] = a.idInterruption                                
                           where a.idAction = @idAction",
                         new[]
                        {
                            typeof(Action),
                            typeof(ActionInterruption),
                            typeof(IntCode),
                        },
                        obj =>
                        {
                            Action a = obj[0] as Action;
                            ActionInterruption ai = obj[1] as ActionInterruption;
                            IntCode i = obj[2] as IntCode;
                            Action actionResult;

                            if (!lookupActions.TryGetValue((int)a.idAction, out actionResult))
                            {
                                actionResult = a;
                                actionResult.intCode = i;
                                actionResult.actionInterruptions = new List<ActionInterruption>();
                                lookupActions.Add((int)a.idAction, actionResult);
                            }

                            actionResult.actionInterruptions.Add(ai);

                            return actionResult;

                        },
                        new
                        {
                            idAction = idAction
                        },
                         splitOn: "idAction,idAction,idIntCode",
                         commandType: CommandType.Text
                         ).AsQueryable();

                    var actionReturn = lookupActions.Values.Cast<Action>().Single();

                    var action = new Action();
                    action.idAction = actionReturn.idAction;
                    action.dtEnd = actionReturn.dtEnd;
                    action.auditInsert = action.auditInsert;
                    action.auditUpdate = action.auditUpdate;
                    action.actionInterruptions = actionReturn.actionInterruptions;
                    action.intCode = actionReturn.intCode;

                    if (action.dtEnd != null)
                    {

                        var dateDone = new DateTime(action.dtEnd.Value.Year, action.dtEnd.Value.Month, action.dtEnd.Value.Day);
                        var deadLine = new DateTime(action.dtDeadLine.Year, action.dtDeadLine.Month, action.dtDeadLine.Day, 23, 59, 59);

                        if (action.Done && (dateDone <= deadLine))
                            action.Status = Status.doneOnTime;
                        else
                            action.Status = Status.doneOnDelay;

                    }
                    else
                    {


                        var deadLine = new DateTime(action.dtDeadLine.Year, action.dtDeadLine.Month, action.dtDeadLine.Day, 23, 59, 59);
                        var actualDate = DateTime.Now;

                        if (!action.Done && (deadLine >= actualDate))
                            action.Status = Status.pendentOnTime;
                        else
                            action.Status = Status.pendentOnDelay;
                    }


                    return action;
                }
            }
            catch (Exception ex)
            {
                message = ex.Message;

                return null;
            }
        }

        public bool DelAction(int idAction, ref string message)
        {
            try
            {

                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEDifa))
                {
                   
                    var result = sqlConn.Execute(
                         @"Delete [eDIFA].[Action] where idAction = @idAction",
                         new
                         {
                             idAction = idAction

                         },
                         commandType: CommandType.Text
                         );

                    return true;
                }
            }
            catch (Exception ex)
            {
                message = ex.Message;

                return false;
            }
        }


        public bool AddActionDefect(DefectAction action, ref string message)
        {
            try
            {

                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEDifa))
                {


                    var id = sqlConn.Query<int>(
                         @"exec [eDIFA].[AddActionDefect]  @factory, @station, @defectCode, @defectDesc, @problem, @actionPlan, @date, @owner, @user, @time, @deadline, @done",
                         new
                         {
                             factory = action.Factory,
                             station = action.Station,
                             defectCode = action.DefectCode,
                             defectDesc = action.DefectDesc,
                             problem = action.Problem,
                             actionPlan = action.ActionPlan,
                             date = action.DtStart,
                             owner = action.Owner,
                             user = action.AuditUser,
                             time = action.VlTime,
                             deadline = action.DtDeadLine,
                             done = action.Done

                         },
                         commandType: CommandType.Text
                         ).Single();

                    action.IdAction = id;

                    return true;
                }
            }
            catch (Exception ex)
            {
                message = ex.Message;

                return false;
            }
        }


        public bool DelActionDefect(int idAction, ref string message)
        {
            try
            {

                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEDifa))
                {

                    var result = sqlConn.Execute(
                         @"Delete [eDIFA].[ActionDefect] where idAction = @idAction",
                         new
                         {
                             idAction = idAction

                         },
                         commandType: CommandType.Text
                         );

                    return true;
                }
            }
            catch (Exception ex)
            {
                message = ex.Message;

                return false;
            }
        }

        public List<Action> GetActions(int? idEquipment, int? idStationGroup, int? idLine, int? idZone, DateTime startDate, DateTime endDate)
        {
            try
            {

                var lookupActions = new Dictionary<int, Action>();

                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEDifa))
                {

                    sqlConn.Query<Action>(
                        @"exec [Report].[spActionIntOverviewChartData] @idEquipment, @idLine, @idStationGroup, @idZone, @startDate, @endDate",
                        new[]
                        {
                            typeof(Action),
                            typeof(ActionInterruption),
                            typeof(InterruptionHistory),
                            typeof(Zone),
                            typeof(Line),
                            typeof(Station),
                            typeof(Equipment),
                            typeof(IntCode),
                        },
                        obj =>
                        {

                            Action a = obj[0] as Action;
                            ActionInterruption ai = obj[1] as ActionInterruption;
                            InterruptionHistory ih = obj[2] as InterruptionHistory;
                            Zone z = obj[3] as Zone;
                            Line l = obj[4] as Line;
                            Station s = obj[5] as Station;
                            Equipment e = obj[6] as Equipment;
                            IntCode i = obj[7] as IntCode;

                            Action action;

                            if (!lookupActions.TryGetValue((int)a.idAction, out action))
                            {
                                action = a;
                                action.actionInterruptions = new List<ActionInterruption>();                                
                                lookupActions.Add((int)a.idAction, action);

                                action.intCode = i;

                                if (a.dtEnd != null)
                                {

                                    var dateDone = new DateTime(a.dtEnd.Value.Year, a.dtEnd.Value.Month, a.dtEnd.Value.Day);
                                    var deadLine = new DateTime(a.dtDeadLine.Year, a.dtDeadLine.Month, a.dtDeadLine.Day, 23, 59, 59);

                                    if (a.Done && (dateDone <= deadLine))
                                        action.Status = Status.doneOnTime;
                                    else
                                        action.Status = Status.doneOnDelay;

                                }
                                else
                                {


                                    var deadLine = new DateTime(a.dtDeadLine.Year, a.dtDeadLine.Month, a.dtDeadLine.Day, 23, 59, 59);
                                    var actualDate = DateTime.Now;

                                    if (!a.Done && (deadLine >= actualDate))
                                        action.Status = Status.pendentOnTime;
                                    else
                                        action.Status = Status.pendentOnDelay;
                                }
                            }

                            ai.interruptionHistory = ih;
                            ai.interruptionHistory.checkAction = true;
                            ai.interruptionHistory.Equipment = e;
                            
                            if (ai.interruptionHistory.Equipment != null)
                            {
                                ai.interruptionHistory.Equipment.Zone = z;
                                ai.interruptionHistory.Equipment.Line = l;
                                ai.interruptionHistory.Equipment.StationGroup = s;
                            }

                            action.actionInterruptions.Add(ai);


                            return action;
                        },
                        new
                        {
                            startDate = startDate,
                            endDate = endDate,
                            idZone = idZone,
                            idLine = idLine,
                            idStationGroup = idStationGroup,
                            idEquipment = idEquipment


                        },
                        splitOn: "idAction,idInterruptionHistory,idZone,idLine,idStationGroup,idStation,idIntCode",
                        commandType: CommandType.Text
                        ).AsQueryable();

                    return lookupActions.Values.Cast<Action>().ToList();
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

    }
}
