using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAL.Dtos;
public class TaskDto
{
    public int TaskId { get; set; }
    public DateTime CreationDate { get; set; }
    public DateTime LastModificationDate { get; set; }
    public string TaskDescription { get; set; }
    public DateTime TaskDate { get; set; }
}
