using HRMS.Core.Postgres.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using UserFeature.Application.Repository;

namespace UserFeature.Infrastructure
{
    public static class ConfigureServiceExtension
    {
        public static IServiceCollection AddUserDependency(this IServiceCollection services, IConfiguration configuration)
        {
            services.TryAddEnumerable(ServiceDescriptor.Scoped<IPostgresEntityConfigurator, UserEntityConfigurator>());
            services.AddScoped<IUserRepository, UserRepository>();
            return services;
        }
    }
}
