using HRMS.Core.Postgres.Helper;
using HRMS.Core.Postgres.Data;
using HRMS.Core.Postgres.Interfaces;
using HRMS.Core.Postgres.Repositories;
using HRMS.Core.Telemetry;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using System.Linq.Expressions;
using LeaveFeature.Application.DTO;
using LeaveFeature.Application.Repository;
using LeaveFeature.Domain;

namespace LeaveFeature.Infrastructure
{
    public class LeaveEntityConfigurator : IPostgresEntityConfigurator
    {
        public void Configure(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<LeaveRequest>(entity =>
            {
                entity.ToTable("LeaveRequest");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Id).HasMaxLength(128);
                entity.Property(e => e.DocumentType).IsRequired().HasMaxLength(128);
                entity.Property(e => e.UserId).IsRequired().HasMaxLength(128);
                entity.Property(e => e.UserName).IsRequired().HasMaxLength(500);
                entity.Property(e => e.LeaveType).IsRequired().HasMaxLength(128);
                entity.Property(e => e.Status).IsRequired().HasMaxLength(128);
                entity.HasIndex(e => e.DocumentType);
                entity.HasIndex(e => e.UserId);
                entity.HasIndex(e => e.Status);
            });

            modelBuilder.Entity<LeaveBalance>(entity =>
            {
                entity.ToTable("LeaveBalance");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Id).HasMaxLength(128);
                entity.Property(e => e.DocumentType).IsRequired().HasMaxLength(128);
                entity.Property(e => e.UserId).IsRequired().HasMaxLength(128);
                entity.HasIndex(e => e.DocumentType);
                entity.HasIndex(e => e.UserId).IsUnique();
            });
        }
    }

    public class LeaveRequestRepository : PostgresDbRepository<LeaveRequest>, ILeaveRequestRepository
    {
        public LeaveRequestRepository(
            PostgresDbContext context,
            ILogger<LeaveRequestRepository> logger,
            ITelemetryService telemetryService,
            IHttpContextAccessor httpContextAccessor)
            : base(context, logger, telemetryService, httpContextAccessor)
        { }

        public override string TableName { get; } = nameof(LeaveRequest);

        public override string GenerateId(LeaveRequest entity) => Guid.NewGuid().ToString();

        public async Task<(IEnumerable<LeaveRequest> result, int count)> GetLeaveHistoryWithCountAsync(GetLeaveHistoryRequest request)
        {
            Expression<Func<LeaveRequest, bool>> filter = x => x.DocumentType == nameof(LeaveRequest);

            if (request.RequestParam != null)
            {
                if (!string.IsNullOrEmpty(request.RequestParam.UserId))
                    filter = filter.And(x => x.UserId == request.RequestParam.UserId);

                if (!string.IsNullOrEmpty(request.RequestParam.Status))
                    filter = filter.And(x => x.Status == request.RequestParam.Status);
            }

            var orderBy = (Expression<Func<LeaveRequest, DateTime?>>)(x => x.CreatedOn);
            return await GetItemsWithCountAsync(filter, request, orderBy);
        }

        public async Task<LeaveRequest?> GetLeaveRequestAsync(string requestId)
        {
            return await GetItemAsync(x => x.Id == requestId && x.DocumentType == nameof(LeaveRequest));
        }
    }

    public class LeaveBalanceRepository : PostgresDbRepository<LeaveBalance>, ILeaveBalanceRepository
    {
        public LeaveBalanceRepository(
            PostgresDbContext context,
            ILogger<LeaveBalanceRepository> logger,
            ITelemetryService telemetryService,
            IHttpContextAccessor httpContextAccessor)
            : base(context, logger, telemetryService, httpContextAccessor)
        { }

        public override string TableName { get; } = nameof(LeaveBalance);

        public override string GenerateId(LeaveBalance entity) => Guid.NewGuid().ToString();

        public async Task<LeaveBalance?> GetLeaveBalanceByUserIdAsync(string userId)
        {
            return await GetItemAsync(x => x.UserId == userId && x.DocumentType == nameof(LeaveBalance));
        }
    }
}
