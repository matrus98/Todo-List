import AddIcon from "@mui/icons-material/Add";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  Box,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItem,
  ListItemSecondaryAction,
  ListItemText,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { useCallback, useEffect, useState } from "react";

type TaskDto = {
  taskId: number;
  creationDate: string;
  lastModificationDate: string;
  taskName: string;
  taskDescription: string;
  taskDate: string;
};

const API_BASE = "https://localhost:44344/api/task";

export const TaskPage = () => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [tasks, setTasks] = useState<TaskDto[]>([]);
  const [loading, setLoading] = useState(false);

  const [openNew, setOpenNew] = useState(false);
  const [newDescription, setNewDesc] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingDesc, setEditingDesc] = useState("");

  useEffect(() => {
    loadTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate]);

  const loadTasks = useCallback(async () => {
    if (!selectedDate) return;
    setLoading(true);
    try {
      const dayParam = encodeURIComponent(selectedDate.toISOString());

      const url = `${API_BASE}?day=${dayParam}`;
      const response = await fetch(url);

      if (!response.ok)
        throw new Error(`Failed to load tasks: ${response.status}`);

      const data: TaskDto[] = await response.json();
      setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [selectedDate]);

  const createTask = useCallback(async () => {
    if (!newDescription.trim() || !selectedDate) return;
    try {
      const url = `${API_BASE}/create?description=${encodeURIComponent(
        newDescription
      )}&day=${encodeURIComponent(selectedDate.toISOString())}`;
      const response = await fetch(url, { method: "POST" });

      if (!response.ok) throw new Error(`Create failed: ${response.status}`);

      setOpenNew(false);
      setNewDesc("");

      await loadTasks();
    } catch (err) {
      console.error(err);
    }
  }, [selectedDate, newDescription, loadTasks]);

  const updateTask = useCallback(
    async (id: number, description: string) => {
      if (!selectedDate) return;
      try {
        const url = `${API_BASE}/${id}/update?description=${encodeURIComponent(
          description
        )}&day=${encodeURIComponent(selectedDate.toISOString())}`;
        const response = await fetch(url, { method: "PUT" });

        if (!response.ok) throw new Error(`Update failed: ${response.status}`);

        setEditingId(null);
        await loadTasks();
      } catch (err) {
        console.error(err);
      }
    },
    [selectedDate, loadTasks]
  );

  const deleteTask = useCallback(async (id: number) => {
    try {
      const url = `${API_BASE}/${id}/delete`;
      const response = await fetch(url, { method: "DELETE" });

      if (!response.ok) throw new Error(`Delete failed: ${response.status}`);

      setTasks((prev) => prev.filter((t) => t.taskId !== id));
    } catch (err) {
      console.error(err);
    }
  }, []);

  const startEditing = useCallback((t: TaskDto) => {
    setEditingId(t.taskId);
    setEditingDesc(t.taskDescription);
  }, []);

  const cancelEditing = useCallback(() => {
    setEditingId(null);
    setEditingDesc("");
  }, []);

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Container maxWidth="md" sx={{ mt: 6 }}>
        <Paper sx={{ p: 3 }} elevation={3}>
          <Stack direction="row" alignItems="center" spacing={2} mb={2}>
            <DatePicker
              label="Select day"
              value={selectedDate}
              onChange={(newVal) => setSelectedDate(newVal)}
              slotProps={{ textField: { fullWidth: true } }}
            />

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setOpenNew(true)}
            >
              Create Task
            </Button>

            <Box sx={{ flex: 1 }} />
            <Typography variant="body2" color="text.secondary">
              {loading ? "Loading..." : `${tasks.length} task(s)`}
            </Typography>
          </Stack>

          <List>
            {tasks.map((t) => (
              <ListItem key={t.taskId} divider>
                {editingId === t.taskId ? (
                  <Box sx={{ width: "100%" }}>
                    <TextField
                      fullWidth
                      value={editingDesc}
                      onChange={(e) => setEditingDesc(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter")
                          updateTask(t.taskId, editingDesc);
                        if (e.key === "Escape") cancelEditing();
                      }}
                      label="Task description"
                      multiline
                      rows={2}
                      sx={{ mb: 1 }}
                    />
                    <Stack direction="row" spacing={1}>
                      <Button
                        variant="contained"
                        startIcon={<CheckIcon />}
                        onClick={() => updateTask(t.taskId, editingDesc)}
                      >
                        Save
                      </Button>
                      <Button
                        variant="outlined"
                        startIcon={<CloseIcon />}
                        onClick={cancelEditing}
                      >
                        Cancel
                      </Button>
                    </Stack>
                  </Box>
                ) : (
                  <>
                    <ListItemText
                      primary={
                        <span
                          onClick={() => startEditing(t)}
                          style={{ cursor: "pointer", wordBreak: "break-word" }}
                          title="Click to edit"
                        >
                          {t.taskDescription}
                        </span>
                      }
                      secondary={
                        <Typography
                          component="span"
                          variant="caption"
                          color="text.secondary"
                        >
                          Task date: {new Date(t.taskDate).toLocaleDateString()}{" "}
                          • Created: {new Date(t.creationDate).toLocaleString()}
                        </Typography>
                      }
                    />

                    <ListItemSecondaryAction>
                      <IconButton
                        edge="end"
                        aria-label="delete"
                        onClick={() => deleteTask(t.taskId)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </>
                )}
              </ListItem>
            ))}
            {tasks.length === 0 && !loading && (
              <ListItem>
                <ListItemText primary="No tasks for this day" />
              </ListItem>
            )}
          </List>
        </Paper>

        <Dialog open={openNew} onClose={() => setOpenNew(false)}>
          <DialogTitle>Create new task</DialogTitle>
          <DialogContent>
            <TextField
              autoFocus
              margin="dense"
              label="Description"
              fullWidth
              multiline
              rows={3}
              value={newDescription}
              onChange={(e) => setNewDesc(e.target.value)}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenNew(false)}>Cancel</Button>
            <Button onClick={createTask} variant="contained">
              Create
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </LocalizationProvider>
  );
};
