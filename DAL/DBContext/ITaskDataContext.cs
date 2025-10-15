using DAL.Tables;
using Microsoft.EntityFrameworkCore;

namespace DAL.DBContext;
public interface ITaskDataContext : IDisposable
{
    DbSet<TaskData> TaskData { get; set; }
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
