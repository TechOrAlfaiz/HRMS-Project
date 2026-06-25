using HRMS.Core.Postgres.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using ServiceRequestFeature.Application.Repository;

namespace ServiceRequestFeature.Infrastructure
{
    public static class ConfigureServiceExtension
    {
        public static IServiceCollection AddServiceRequestDependency(this IServiceCollection services, IConfiguration configuration)
        {
            services.TryAddEnumerable(ServiceDescriptor.Scoped<IPostgresEntityConfigurator, ServiceRequestEntityConfigurator>());
            services.AddScoped<IServiceRequestRepository, ServiceRequestRepository>();
            return services;
        }
    }
}
