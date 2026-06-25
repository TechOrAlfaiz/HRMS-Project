using HRMS.Core.Postgres.Helper;
using HRMS.Core.Postgres.Data;
using HRMS.Core.Postgres.Interfaces;
using HRMS.Core.Postgres.Repositories;
using HRMS.Core.Telemetry;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using System.Linq.Expressions;
using ServiceRequestFeature.Application.DTO;
using ServiceRequestFeature.Application.Repository;
using ServiceRequestFeature.Domain;

namespace ServiceRequestFeature.Infrastructure
{
    public class ServiceRequestEntityConfigurator : IPostgresEntityConfigurator
    {
        public void Configure(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<ServiceRequest>(entity =>
            {
                entity.ToTable("ServiceRequest");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Id).HasMaxLength(128);
                entity.Property(e => e.DocumentType).IsRequired().HasMaxLength(128);
                entity.Property(e => e.RequestType).IsRequired().HasMaxLength(256);
                entity.Property(e => e.Details).IsRequired();
                entity.Property(e => e.Status).IsRequired().HasMaxLength(128);
                entity.Property(e => e.RequesterUserId).IsRequired().HasMaxLength(128);
                entity.Property(e => e.RequesterUserName).IsRequired().HasMaxLength(500);
                entity.Property(e => e.AssignedToUserId).HasMaxLength(128);
                entity.Property(e => e.AssignedToUserName).HasMaxLength(500);
                entity.HasIndex(e => e.DocumentType);
                entity.HasIndex(e => e.RequesterUserId);
                entity.HasIndex(e => e.Status);
            });
        }
    }

    public class ServiceRequestRepository : PostgresDbRepository<ServiceRequest>, IServiceRequestRepository
    {
        public ServiceRequestRepository(
            PostgresDbContext context,
            ILogger<ServiceRequestRepository> logger,
            ITelemetryService telemetryService,
            IHttpContextAccessor httpContextAccessor)
            : base(context, logger, telemetryService, httpContextAccessor)
        { }

        public override string TableName { get; } = nameof(ServiceRequest);

        public override string GenerateId(ServiceRequest entity) => Guid.NewGuid().ToString();

        private Expression<Func<ServiceRequest, bool>> GetAllServiceRequestsQuery(GetAllServiceRequestsRequest request)
        {
            Expression<Func<ServiceRequest, bool>> filter = x => x.DocumentType == nameof(ServiceRequest);

            if (request.RequestParam == null)
                return filter;

            var serviceRequest = request.RequestParam;

            if (!string.IsNullOrEmpty(serviceRequest.RequestId))
                filter = filter.And(x => x.Id == serviceRequest.RequestId);

            if (!string.IsNullOrEmpty(serviceRequest.RequesterUserId))
                filter = filter.And(x => x.RequesterUserId == serviceRequest.RequesterUserId);

            if (!string.IsNullOrEmpty(serviceRequest.AssignedToUserId))
                filter = filter.And(x => x.AssignedToUserId == serviceRequest.AssignedToUserId);

            if (!string.IsNullOrEmpty(serviceRequest.Status))
                filter = filter.And(x => x.Status == serviceRequest.Status);

            if (!string.IsNullOrEmpty(serviceRequest.RequestType))
                filter = filter.And(x => x.RequestType == serviceRequest.RequestType);

            if (!string.IsNullOrEmpty(serviceRequest.Keyword))
            {
                var keyword = serviceRequest.Keyword.ToLower().Trim();
                Expression<Func<ServiceRequest, bool>> keywordFilter = n => false;

                Expression<Func<ServiceRequest, bool>> details = a => a.Details != null && a.Details.ToLower().Contains(keyword);
                Expression<Func<ServiceRequest, bool>> reqName = a => a.RequesterUserName != null && a.RequesterUserName.ToLower().Contains(keyword);

                keywordFilter = keywordFilter.Or(details).Or(reqName);
                filter = filter.And(keywordFilter);
            }

            return filter;
        }

        public async Task<(IEnumerable<ServiceRequest> result, int count)> GetAllServiceRequestsWithCountAsync(GetAllServiceRequestsRequest request)
        {
            var orderBy = (Expression<Func<ServiceRequest, DateTime?>>)(x => x.CreatedOn);
            return await GetItemsWithCountAsync(GetAllServiceRequestsQuery(request), request, orderBy);
        }

        public async Task<ServiceRequest?> GetServiceRequestAsync(GetAllServiceRequestsRequest request)
        {
            return await GetItemAsync(GetAllServiceRequestsQuery(request));
        }
    }
}
