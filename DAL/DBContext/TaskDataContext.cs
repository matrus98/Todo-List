using DAL.Tables;
using Microsoft.EntityFrameworkCore;

namespace DAL.DBContext;
public class TaskDataContext : DbContext, ITaskDataContext
{
    public TaskDataContext(DbContextOptions<TaskDataContext> options) : base(options)
    {
    }

    public virtual DbSet<TaskData> TaskData { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
    }

    public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        return base.SaveChangesAsync(cancellationToken);
    }
}
