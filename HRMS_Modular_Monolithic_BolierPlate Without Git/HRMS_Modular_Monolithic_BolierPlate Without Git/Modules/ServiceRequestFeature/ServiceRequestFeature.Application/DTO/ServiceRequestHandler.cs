using AutoMapper;
using HRMS.Core.Telemetry.Exceptions;
using HRMS.Shared.Application.Constants;
using HRMS.Shared.Application.DTOs;
using MediatR;
using Microsoft.AspNetCore.Http;
using ServiceRequestFeature.Application.Repository;
using ServiceRequestFeature.Domain;

namespace ServiceRequestFeature.Application.DTO
{
    public class CreateServiceRequestHandler : IRequestHandler<CreateServiceRequestRequest, BaseResponse<CreateServiceRequestResponse>>
    {
        private readonly IMapper _mapper;
        private readonly IServiceRequestRepository _repository;

        public CreateServiceRequestHandler(IMapper mapper, IServiceRequestRepository repository)
        {
            _mapper = mapper;
            _repository = repository;
        }

        public async Task<BaseResponse<CreateServiceRequestResponse>> Handle(CreateServiceRequestRequest request, CancellationToken cancellationToken)
        {
            if (request == null || request.RequestParam == null)
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var response = new BaseResponse<CreateServiceRequestResponse>();
            var entity = _mapper.Map<ServiceRequest>(request.RequestParam);
            entity = await _repository.AddItemAsync(entity);

            if (entity != null)
            {
                response.Data = new CreateServiceRequestResponse { RequestId = entity.Id };
                response.StatusCode = StatusCodes.Status200OK;
                response.Message = string.Format(Messaging.Insert, nameof(ServiceRequest));
                response.Success = true;
            }

            return response;
        }
    }

    public sealed class GetAllServiceRequestsHandler : IRequestHandler<GetAllServiceRequestsRequest, BaseResponsePagination<GetAllServiceRequestsResponse>>
    {
        private readonly IMapper _mapper;
        private readonly IServiceRequestRepository _repository;

        public GetAllServiceRequestsHandler(IServiceRequestRepository repository, IMapper mapper)
        {
            _mapper = mapper;
            _repository = repository;
        }

        public async Task<BaseResponsePagination<GetAllServiceRequestsResponse>> Handle(GetAllServiceRequestsRequest request, CancellationToken cancellationToken)
        {
            if (request == null)
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var response = new BaseResponsePagination<GetAllServiceRequestsResponse>();
            (var items, int count) = await _repository.GetAllServiceRequestsWithCountAsync(request);

            if (items != null && items.Any())
            {
                var data = _mapper.Map<IReadOnlyList<ServiceRequest>, IReadOnlyList<GetAllServiceRequestsItem>>(items.ToList());
                response.Data = new GetAllServiceRequestsResponse { ServiceRequests = data.ToList() };

                if (request.PageCriteria != null && request.PageCriteria.EnablePage)
                {
                    response.Meta = new Meta
                    {
                        Skip = request.PageCriteria.Skip,
                        Take = request.PageCriteria.PageSize,
                        TotalCount = count
                    };
                }
            }

            response.Success = true;
            response.StatusCode = StatusCodes.Status200OK;
            return response;
        }
    }

    public sealed class UpdateServiceRequestHandler : IRequestHandler<UpdateServiceRequestRequest, BaseResponse<UpdateServiceRequestResponse>>
    {
        private readonly IMapper _mapper;
        private readonly IServiceRequestRepository _repository;

        public UpdateServiceRequestHandler(IMapper mapper, IServiceRequestRepository repository)
        {
            _mapper = mapper;
            _repository = repository;
        }

        public async Task<BaseResponse<UpdateServiceRequestResponse>> Handle(UpdateServiceRequestRequest request, CancellationToken cancellationToken)
        {
            if (request?.RequestParam == null || string.IsNullOrEmpty(request.RequestParam.RequestId))
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var existing = await _repository.GetServiceRequestAsync(new GetAllServiceRequestsRequest
            {
                RequestParam = new GetAllServiceRequestsDto { RequestId = request.RequestParam.RequestId }
            });

            if (existing == null)
                throw new NotFoundException(string.Format(Messaging.NotFound, nameof(ServiceRequest)));

            existing.Status = request.RequestParam.Status;
            existing.Resolution = request.RequestParam.Resolution;
            
            if (!string.IsNullOrEmpty(request.RequestParam.AssignedToUserId))
            {
                existing.AssignedToUserId = request.RequestParam.AssignedToUserId;
                existing.AssignedToUserName = request.RequestParam.AssignedToUserName;
            }

            existing.ModifiedOn = DateTime.UtcNow;

            await _repository.UpdateItemAsync(existing.Id, existing);

            return new BaseResponse<UpdateServiceRequestResponse>
            {
                Data = new UpdateServiceRequestResponse { RequestId = existing.Id },
                StatusCode = StatusCodes.Status200OK,
                Message = string.Format(Messaging.Update, nameof(ServiceRequest)),
                Success = true
            };
        }
    }

    public sealed class DeleteServiceRequestHandler : IRequestHandler<DeleteServiceRequestRequest, BaseResponse<DeleteServiceRequestResponse>>
    {
        private readonly IServiceRequestRepository _repository;

        public DeleteServiceRequestHandler(IServiceRequestRepository repository)
        {
            _repository = repository;
        }

        public async Task<BaseResponse<DeleteServiceRequestResponse>> Handle(DeleteServiceRequestRequest request, CancellationToken cancellationToken)
        {
            if (request?.RequestParam == null || string.IsNullOrEmpty(request.RequestParam.RequestId))
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var existing = await _repository.GetServiceRequestAsync(new GetAllServiceRequestsRequest
            {
                RequestParam = new GetAllServiceRequestsDto { RequestId = request.RequestParam.RequestId }
            });

            if (existing == null)
                throw new NotFoundException(string.Format(Messaging.NotFound, nameof(ServiceRequest)));

            await _repository.DeleteItemAsync(existing.Id);

            return new BaseResponse<DeleteServiceRequestResponse>
            {
                Data = new DeleteServiceRequestResponse { RequestId = existing.Id },
                StatusCode = StatusCodes.Status200OK,
                Message = string.Format(Messaging.Delete, nameof(ServiceRequest)),
                Success = true
            };
        }
    }
}
