using Ninject;
using Tenaris.Confab.eDifa.Repositories;

namespace Tenaris.Confab.eDifa.Services
{
    public static class NinjectConfig
    {

        public static void Start(IKernel kernel)
        {
            kernel.Bind<IEquipmentRepository>().To<EquipmentRepository>();
            kernel.Bind<IOverviewRepository>().To<OverviewRepository>();
            kernel.Bind<IProductivityRepository>().To<ProductivityRepository>();
            kernel.Bind<IIndicatorsRepository>().To<IndicatorsRepository>();
            kernel.Bind<IInterruptionsRepository>().To<InterruptionsRepository>();
            kernel.Bind<IActionsRepository>().To<ActionsRepository>();
            kernel.Bind<IQualityRepository>().To<QualityRepository>();
            kernel.Bind<IEfficiencyRepository>().To<EfficiencyRepository>();
        }
    }
}
