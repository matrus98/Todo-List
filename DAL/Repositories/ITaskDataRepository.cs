using DAL.Dtos;

namespace DAL.Repositories;
public interface ITaskDataRepository
{
    Task CreateTask(DateTime day, string description);
    Task<List<TaskDto>> GetTasks(DateTime date);
    Task UpdateTask(int taskId, DateTime day, string description);
    Task DeleteTask(int id);
}
