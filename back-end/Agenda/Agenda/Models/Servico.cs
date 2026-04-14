using System;
using System.Collections.Generic;

namespace Agenda.Models;

public partial class Servico
{
    public int ServicoId { get; set; }

    public string? Nome { get; set; }

    public int? DuracaoMinutos { get; set; }

    public int? Valor { get; set; }

    public int? EmpresaId { get; set; }

    public string? Descricao { get; set; }
}
