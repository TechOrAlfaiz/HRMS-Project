using AutoMapper;
using PayrollFeature.Domain;

namespace PayrollFeature.Application.DTO
{
    public class GetPayrollMapper : Profile
    {
        public GetPayrollMapper()
        {
            CreateMap<Payroll, GetPayrollItem>()
                .ForMember(dest => dest.PayrollId, opt => opt.MapFrom(src => src.Id));
        }
    }
}
