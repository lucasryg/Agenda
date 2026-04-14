using Agenda.Domain.Models;

namespace Agenda.Application.Services
{
    public class ClienteService : GenericService<Cliente>
    {
        public ClienteService(GenericRepository<Cliente> repository) : base(repository)
        {
        }
    }
}