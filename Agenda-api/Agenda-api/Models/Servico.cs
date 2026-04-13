using System;
using System.Collections.Generic;

namespace Agenda_api.Models;

/// <summary>
/// serviços
/// </summary>
public partial class Servico
{
    public long IdServico { get; set; }

    public string Nome { get; set; } = null!;

    public double Valor { get; set; }

    public virtual Agendamento? Agendamento { get; set; }
}
