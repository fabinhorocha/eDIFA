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
    public class InterruptionsRepository : IInterruptionsRepository
    {
     
    
        public List<InterruptionHistory> GetInterruptions(int? idEquipment, int? idStationGroup, int? idLine, int? idZone, DateTime startDate, DateTime endDate)
        {
            try
            {
                var lookupInterruptions = new Dictionary<int, InterruptionHistory>();
                using (var sqlConn = new SqlConnection(Properties.Settings.Default.dbConnectionEDifa))
                {
                   

                    sqlConn.Query<InterruptionHistory>(
                        @"exec [TFC].[spGetInterruptionHistory] @startDate, @endDate, @idZone, @idLine, @idStationGroup, @idEquipment",
                        new[]
                        {
                            typeof(InterruptionHistory),
                            typeof(IntCode),
                            typeof(InterruptionGroup),
                            typeof(Stage),
                            typeof(Equipment),
                            typeof(Station),
                            typeof(Line),
                            typeof(Zone),                           
                            typeof(ActionInterruption),
                             typeof(Action),
                        },
                        obj =>
                        {

                            InterruptionHistory i = obj[0] as InterruptionHistory;
                            IntCode ic = obj[1] as IntCode;
                            InterruptionGroup ig = obj[2] as InterruptionGroup;
                            Stage st = obj[3] as Stage;
                            Equipment s = obj[4] as Equipment;
                            Station sg = obj[5] as Station;
                            Line l = obj[6] as Line;
                            Zone z = obj[7] as Zone;
                            ActionInterruption ai = obj[8] as ActionInterruption;
                            Action a = obj[9] as Action;
                            

                            InterruptionHistory interrupt;

                            if (!lookupInterruptions.TryGetValue(i.idInterruptionHistory, out interrupt))
                            {
                                s.idEquipment = i.idEquipment;

                                interrupt = i;
                                interrupt.intCode = ic;
                                interrupt.interruptionGroup = ig;
                                interrupt.Stage = st;
                                interrupt.Equipment = s;
                                interrupt.Equipment.Line = l;
                                interrupt.Equipment.Zone = z;
                                interrupt.StationGroup = sg;
                                
                                
                                if (ai != null){
                                    ai.idAction = a.idAction;
                                    interrupt.actionInterruption = ai;
                                    interrupt.actionInterruption.action = a;
                                    interrupt.checkAction = true;
                                    //interrupt.actionInterruption.interruptionHistory = i;
                                }


                                lookupInterruptions.Add(i.idInterruptionHistory, interrupt);
                            }
                           

                            return interrupt;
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
                        splitOn: "idIntCode,idInterruption,idStage,idStation,idStationGroup,idLine,idZone,idInterruptionHistory,idAction",
                        commandType: CommandType.Text
                        ).ToList();

                    return lookupInterruptions.Values.Cast<InterruptionHistory>().ToList();
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }


        

    }
}
