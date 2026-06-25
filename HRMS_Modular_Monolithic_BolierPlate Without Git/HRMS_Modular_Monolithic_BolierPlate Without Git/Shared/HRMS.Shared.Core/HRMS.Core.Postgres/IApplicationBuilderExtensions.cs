using HRMS.Core.Postgres.Data;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

namespace HRMS.Core.Postgres
{
    public static class IApplicationBuilderExtensions
    {
        public static void EnsurePostgresDbIsCreated(this IApplicationBuilder builder)
        {
            using var serviceScope = builder.ApplicationServices.GetRequiredService<IServiceScopeFactory>().CreateScope();
            var context = serviceScope.ServiceProvider.GetRequiredService<PostgresDbContext>();
            var env = serviceScope.ServiceProvider.GetRequiredService<IWebHostEnvironment>();

            if (env.IsDevelopment())
            {
                // In development, we might still want to drop/recreate or just use migrations.
                // Switching fully to Migrations is safer.
                context.Database.Migrate();
            }
            else
            {
                context.Database.Migrate();
            }
        }

        private static bool HasTable(PostgresDbContext context, string tableName)
        {
            var connection = context.Database.GetDbConnection();
            var shouldClose = connection.State != System.Data.ConnectionState.Open;
            if (shouldClose)
                connection.Open();

            try
            {
                using var command = connection.CreateCommand();
                command.CommandText =
                    $"SELECT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = '{tableName}')";
                var result = command.ExecuteScalar();
                return result is bool exists && exists;
            }
            finally
            {
                if (shouldClose)
                    connection.Close();
            }
        }
    }
}
