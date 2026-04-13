using System;
using System.Collections.Generic;

namespace Agenda_api.Models;

/// <summary>
/// agendamentos
/// </summary>
public partial class Agendamento
{
    public long IdAgendamento { get; set; }

    public string? Descricao { get; set; }

    public DateTime HorarioAgendado { get; set; }

    public DateTime CriadoEm { get; set; }

    public virtual Cliente IdAgendamento1 { get; set; } = null!;

    public virtual Servico IdAgendamento2 { get; set; } = null!;

    public virtual Barbeiro IdAgendamentoNavigation { get; set; } = null!;
}
