using TodoFeature.Infrastructure;
using UserFeature.Infrastructure;
using AttendanceFeature.Infrastructure;
using PayrollFeature.Infrastructure;
using ServiceRequestFeature.Infrastructure;
using LeaveFeature.Infrastructure;

namespace HRMS.API.RegisterDependencies
{
    public static class RepositoryRegistration
    {
        public static IServiceCollection AddModulesDependencyInjection(this IServiceCollection services, IConfiguration configuration)
        {
            services.AddTodoDependency(configuration);
            services.AddUserDependency(configuration);
            services.AddAttendanceDependency(configuration);
            services.AddPayrollDependency(configuration);
            services.AddServiceRequestDependency(configuration);
            services.AddLeaveDependency(configuration);
            return services;
        }
    }
}
