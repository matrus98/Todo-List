using System.ComponentModel.DataAnnotations;

namespace DAL.Tables;
public class TaskData : BaseTableData
{
    [Key]
    public int TaskId { get; set; }

    [MaxLength(1000)]
    public string TaskDescription { get; set; }

    public DateTime TaskDate { get; set; }
}
