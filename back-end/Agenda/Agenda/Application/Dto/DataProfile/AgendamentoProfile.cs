using AutoMapper;

namespace Agenda.Application.Dto.DataProfile
{
    public class AgendamentoProfile : Profile
    {
        public AgendamentoProfile()
        {
            CreateMap<Domain.Models.Agendamento, Dto.AgendamentoDto>();
            CreateMap<Dto.AgendamentoDto, Domain.Models.Agendamento>();
            CreateMap<Dto.AgendamentoCreateDto, Domain.Models.Agendamento>();
        }
    }
} 