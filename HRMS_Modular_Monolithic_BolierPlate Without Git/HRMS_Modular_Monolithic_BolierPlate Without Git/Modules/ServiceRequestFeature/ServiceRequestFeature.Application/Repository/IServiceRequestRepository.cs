using HRMS.Core.Postgres.Repositories;
using ServiceRequestFeature.Application.DTO;
using ServiceRequestFeature.Domain;

namespace ServiceRequestFeature.Application.Repository
{
    public interface IServiceRequestRepository : IPostgresRepository<ServiceRequest>
    {
        Task<(IEnumerable<ServiceRequest> result, int count)> GetAllServiceRequestsWithCountAsync(GetAllServiceRequestsRequest request);
        Task<ServiceRequest?> GetServiceRequestAsync(GetAllServiceRequestsRequest request);
    }
}
