using System;
using System.Collections.Generic;

namespace Agenda_api.Models;

/// <summary>
/// barbeiros
/// </summary>
public partial class Barbeiro
{
    public long IdBarbeiro { get; set; }

    public string Nome { get; set; } = null!;

    public decimal Telefone { get; set; }

    public DateTime CriadoEm { get; set; }

    public virtual Agendamento? Agendamento { get; set; }
}
