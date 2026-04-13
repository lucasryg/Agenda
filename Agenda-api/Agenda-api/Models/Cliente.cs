using System;
using System.Collections.Generic;

namespace Agenda_api.Models;

/// <summary>
/// clientes
/// </summary>
public partial class Cliente
{
    public long IdCliente { get; set; }

    public string Nome { get; set; } = null!;

    public short? Idade { get; set; }

    public decimal Telefone { get; set; }

    public DateTime CriadoEm { get; set; }

    public virtual Agendamento? Agendamento { get; set; }
}
