import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert,
  FormControl, InputLabel, Select, MenuItem,
  FormControlLabel,
  Checkbox
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Gate, listGatesAdminApi, createGateApi, updateGateApi, deleteGateApi} from "../api/gates.api";

export default function AdminGatesPage() {
  const [gates, setGates] = useState<Gate[]>([]);
  const [error, setError] = useState("");

  const [editId, setEditId] = useState<number | null>(null);

  const [code, setCode] = useState("");
  const [terminal, setTerminal] = useState("");
  const [is_available, setIsAvailable] = useState(true);

  const load = async () => {
    try {
      setError("");
      const data = await listGatesAdminApi();
      setGates(data.results); // DRF paginado
    } catch {
      setError("No se pudo cargar gates. ¿Login? ¿Token admin?");
    }
  };


  useEffect(() => { load();}, []);

  const save = async () => {
    try {
      setError("");
      if (!code.trim() || !terminal.trim()) return setError("Modelo y terminal son requeridos");

      const payload = {
        code: code.trim(),
        terminal: terminal.trim(),
        is_available: is_available,
      };

      if (editId) await updateGateApi(editId, payload);
      else await createGateApi(payload as any);

      setEditId(null);
      setCode("");
      setTerminal("");
      setIsAvailable(true);
      await load();
    } catch {
      setError("No se pudo guardar gate. ¿Token admin?");
    }
  };

  const startEdit = (v: Gate) => {
    setEditId(v.id);
    setCode(v.code || "");
    setTerminal(v.terminal || "");
    setIsAvailable(v.is_available || true);
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deleteGateApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar gate. ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Vehículos (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack spacing={2} sx={{ mb: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>

            <TextField label="Modelo" value={code} onChange={(e) => setCode(e.target.value)} fullWidth />
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <TextField label="Placa" value={terminal} onChange={(e) => setTerminal(e.target.value)} sx={{ width: 220 }} />
            <FormControlLabel
                control={
                <Checkbox checked={is_available} onChange={(e) => setIsAvailable(e.target.checked)} />
                }
                label="Disponible"
            />

            <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
            <Button variant="outlined" onClick={() => { setEditId(null); setCode(""); setTerminal(""); setIsAvailable(true); }}>Limpiar</Button>
            <Button variant="outlined" onClick={() => { load(); }}>Refrescar</Button>
          </Stack>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Code</TableCell>
              <TableCell>Terminal</TableCell>
              <TableCell>Disponible</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {gates.map((v) => (
              <TableRow key={v.id}>
                <TableCell>{v.id}</TableCell>
                <TableCell>{v.code}</TableCell>
                <TableCell>{v.terminal}</TableCell>
                <TableCell>{v.is_available || "Si"}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(v)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(v.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}