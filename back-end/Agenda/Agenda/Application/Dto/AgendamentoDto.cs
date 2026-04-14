using Agenda.Domain.Models;

namespace Agenda.Application.Dto
{
    public class AgendamentoDto
    {
        public int AgendamentoId { get; set; }
        public int? ClienteId { get; set; }

        public int? ProfissionalId { get; set; }

        public int? ServicoId { get; set; }

        public DateTime? DataHora { get; set; }

        public string? Status { get; set; }

        public string? Observacoes { get; set; }
    }

    public class AgendamentoCreateDto
    {
        public int? ClienteId { get; set; }
        public int? ProfissionalId { get; set; }
        public int? ServicoId { get; set; }
        public DateTime? DataHora { get; set; }
        public string? Status { get; set; }
        public string? Observacoes { get; set; }
    }

    public class AgendamentoUpdateDto
    {
        public int AgendamentoId { get; set; }
        public int? ClienteId { get; set; }
        public int? ProfissionalId { get; set; }
        public int? ServicoId { get; set; }
        public DateTime? DataHora { get; set; }
        public string? Status { get; set; }
        public string? Observacoes { get; set; }
    }
}
