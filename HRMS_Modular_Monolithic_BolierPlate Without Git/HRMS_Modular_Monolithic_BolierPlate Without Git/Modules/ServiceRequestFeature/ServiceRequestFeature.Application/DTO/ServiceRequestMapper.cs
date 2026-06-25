using AutoMapper;
using ServiceRequestFeature.Application.DTO;
using ServiceRequestFeature.Domain;

namespace ServiceRequestFeature.Application.DTO
{
    public class CreateServiceRequestMapper : Profile
    {
        public CreateServiceRequestMapper()
        {
            CreateMap<CreateServiceRequestDto, ServiceRequest>()
                .ForMember(dest => dest.Id, opt => opt.MapFrom(_ => Guid.NewGuid().ToString()))
                .ForMember(dest => dest.Status, opt => opt.MapFrom(_ => "Pending"))
                .ForMember(dest => dest.CreatedOn, opt => opt.MapFrom(_ => DateTime.UtcNow))
                .ForMember(dest => dest.CreatedByUserId, opt => opt.MapFrom(src => src.RequesterUserId))
                .ForMember(dest => dest.CreatedByUserName, opt => opt.MapFrom(src => src.RequesterUserName));
        }
    }

    public class UpdateServiceRequestMapper : Profile
    {
        public UpdateServiceRequestMapper()
        {
            CreateMap<UpdateServiceRequestDto, ServiceRequest>()
                .ForMember(dest => dest.Id, opt => opt.MapFrom(src => src.RequestId))
                .ForMember(dest => dest.ModifiedOn, opt => opt.MapFrom(_ => DateTime.UtcNow));
        }
    }

    public sealed class GetAllServiceRequestsMapper : Profile
    {
        public GetAllServiceRequestsMapper()
        {
            CreateMap<ServiceRequest, GetAllServiceRequestsItem>()
                .ForMember(dest => dest.RequestId, opt => opt.MapFrom(src => src.Id));
        }
    }
}
