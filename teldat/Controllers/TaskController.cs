using DAL.Dtos;
using DAL.Repositories;
using Microsoft.AspNetCore.Mvc;
using System.Net;

namespace teldat.Controllers;

[ApiController]
[Route("api/task")]
public class TaskController : Controller
{
    private readonly ITaskDataRepository _taskDataRepository;

    public TaskController(ITaskDataRepository taskDataRepository)
    {
        _taskDataRepository = taskDataRepository;
    }

    [HttpGet]
    public async Task<ActionResult<List<TaskDto>>> GetTasksForDate([FromQuery] DateTime day)
    {
        var result = await _taskDataRepository.GetTasks(day);

        return Ok(result);
    }

    [HttpPost]
    [Route("create")]
    public async Task<ActionResult> CreateTask([FromQuery] DateTime day, [FromQuery] string description)
    {
        await _taskDataRepository.CreateTask(day, description);

        return Created();
    }

    [HttpPut]
    [Route("{id}/update")]
    public async Task<ActionResult> UpdateTask([FromRoute] int id, [FromQuery] DateTime day, [FromQuery] string description)
    {
        await _taskDataRepository.UpdateTask(id, day, description);

        return Ok();
    }

    [HttpDelete]
    [Route("{id}/delete")]
    public async Task<ActionResult> DeleteTask([FromRoute] int id)
    {
        await _taskDataRepository.DeleteTask(id);

        return Ok();
    }
}
