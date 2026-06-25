using HRMS.Core.Postgres.Data;
using HRMS.Core.Postgres.Interfaces;
using HRMS.Core.Postgres.Repositories;
using HRMS.Core.Telemetry;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using AttendanceFeature.Application.Repository;
using AttendanceFeature.Domain;

namespace AttendanceFeature.Infrastructure
{
    public class AttendanceEntityConfigurator : IPostgresEntityConfigurator
    {
        public void Configure(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Attendance>(entity =>
            {
                entity.ToTable("Attendance");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Id).HasMaxLength(128);
                entity.Property(e => e.DocumentType).IsRequired().HasMaxLength(128);
                entity.Property(e => e.UserId).IsRequired().HasMaxLength(128);
                entity.Property(e => e.UserName).HasMaxLength(500);
                entity.Property(e => e.Status).HasMaxLength(128);
                entity.HasIndex(e => e.UserId);
                entity.HasIndex(e => e.DocumentType);
            });
        }
    }

    public class AttendanceRepository : PostgresDbRepository<Attendance>, IAttendanceRepository
    {
        public AttendanceRepository(
            PostgresDbContext context,
            ILogger<AttendanceRepository> logger,
            ITelemetryService telemetryService,
            IHttpContextAccessor httpContextAccessor)
            : base(context, logger, telemetryService, httpContextAccessor)
        { }

        public override string TableName { get; } = nameof(Attendance);

        public override string GenerateId(Attendance entity) => Guid.NewGuid().ToString();

        public async Task<Attendance?> GetActiveAttendanceAsync(string userId)
        {
            return await GetItemAsync(x => x.UserId == userId && x.ClockOut == null && x.DocumentType == nameof(Attendance));
        }
    }
}
