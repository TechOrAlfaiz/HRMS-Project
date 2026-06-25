using HRMS.Core.Postgres.Data;
using HRMS.Core.Postgres.Interfaces;
using HRMS.Core.Postgres.Repositories;
using HRMS.Core.Telemetry;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using UserFeature.Application.Repository;
using UserFeature.Domain;

namespace UserFeature.Infrastructure
{
    public class UserEntityConfigurator : IPostgresEntityConfigurator
    {
        public void Configure(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<User>(entity =>
            {
                entity.ToTable("User");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Id).HasMaxLength(128);
                entity.Property(e => e.DocumentType).IsRequired().HasMaxLength(128);
                entity.Property(e => e.Email).IsRequired().HasMaxLength(256);
                entity.Property(e => e.PasswordHash).IsRequired().HasMaxLength(500);
                entity.Property(e => e.Name).IsRequired().HasMaxLength(500);
                entity.Property(e => e.Role).HasMaxLength(128);
                entity.Property(e => e.Status).HasMaxLength(128);
                entity.HasIndex(e => e.Email).IsUnique();
                entity.HasIndex(e => e.DocumentType);
                entity.HasIndex(e => e.Role);
            });
        }
    }

    public class UserRepository : PostgresDbRepository<User>, IUserRepository
    {
        public UserRepository(
            PostgresDbContext context,
            ILogger<UserRepository> logger,
            ITelemetryService telemetryService,
            IHttpContextAccessor httpContextAccessor)
            : base(context, logger, telemetryService, httpContextAccessor)
        { }

        public override string TableName { get; } = nameof(User);

        public override string GenerateId(User entity) => Guid.NewGuid().ToString();

        public async Task<User?> GetUserByEmailAsync(string email)
        {
            return await GetItemAsync(x => x.Email.ToLower() == email.ToLower() && x.DocumentType == nameof(User));
        }
    }
}
