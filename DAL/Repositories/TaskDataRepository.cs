using DAL.DBContext;
using DAL.Dtos;
using DAL.Tables;
using Microsoft.EntityFrameworkCore;

namespace DAL.Repositories;
public class TaskDataRepository : ITaskDataRepository
{
    private readonly ITaskDataContext _taskDataContext;

    public TaskDataRepository(ITaskDataContext taskDataContext)
    {
        _taskDataContext = taskDataContext;
    }

    public async Task<List<TaskDto>> GetTasks(DateTime date)
        => await _taskDataContext.TaskData
            .AsNoTracking()
            .Where(x => x.TaskDate.Date == date.Date)
            .Select(x => new TaskDto
            {
                TaskId = x.TaskId,
                CreationDate = x.CreationDate,
                LastModificationDate = x.LastModificationDate,
                TaskDescription = x.TaskDescription,
                TaskDate = x.TaskDate,
            })
            .ToListAsync();

    public async Task CreateTask(DateTime day, string description)
    {
        // +failure handling
        await _taskDataContext.TaskData.AddAsync(new TaskData
        {
            CreationDate = DateTime.Now,
            LastModificationDate = DateTime.Now,
            TaskDescription = description,
            TaskDate = day,
        });

        await _taskDataContext.SaveChangesAsync();
    }

    public async Task UpdateTask(int taskId, DateTime day, string description)
    {
        var task = await _taskDataContext.TaskData.FirstOrDefaultAsync(x => x.TaskId == taskId);

        if (task is null)
        {
            await CreateTask(day, description);
            return;
        }

        task.TaskDescription = description;
        task.LastModificationDate = DateTime.Now;
        task.TaskDate = day;

        await _taskDataContext.SaveChangesAsync();
    }

    public async Task DeleteTask(int id)
    {
        await _taskDataContext.TaskData
            .Where(x => x.TaskId == id)
            .ExecuteDeleteAsync();
    }
}
