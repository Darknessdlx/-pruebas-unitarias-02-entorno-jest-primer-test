import { Request, Response } from 'express';

const tareas = [
  { id: 1, titulo: "Estudiar pruebas", completada: false },
  { id: 2, titulo: "Hacer ejercicio", completada: true },
];

export function obtenerTareas(req: Request, res: Response) {
  res.json(tareas);
}

export function crearTarea(req: Request, res: Response) {
  const { titulo, completada } = req.body ?? {};

  if (!titulo || typeof titulo !== 'string' || titulo.trim() === '') {
    return res.status(400).json({ error: 'El título es obligatorio' });
  }

  const nuevaTarea = {
    id: tareas.length > 0 ? tareas[tareas.length - 1].id + 1 : 1,
    titulo: titulo.trim(),
    completada: typeof completada === 'boolean' ? completada : false,
  };

  tareas.push(nuevaTarea);
  return res.status(201).json(nuevaTarea);
}
