
using Agenda_api.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Agenda_api.Interface
{
    public interface IGenericRepository<T> where T : class, IEntity
    {
        Task<List<T>> GetAll();
        Task<T> Get(int id);
        Task<T> Add(T entity);
        Task<T> Update(T entity);
        Task<T> Delete(int id);
    }
}
