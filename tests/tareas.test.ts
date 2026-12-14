import request from 'supertest';
import app from '../src/app';
import { limpiarTareas, obtenerTodasLasTareas } from '../src/services/tareas.service';

describe('GET /tareas', () => {
  test('debe responder con status 200 y el arreglo de tareas', async () => {
    const response = await request(app).get('/tareas');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body).toEqual([
      {
        id: 1,
        titulo: 'Estudiar pruebas',
        completada: false,
        descripcion: 'Estudiar pruebas unitarias usando Jest',
      },
      {
        id: 2,
        titulo: 'Hacer ejercicio',
        completada: true,
        descripcion: 'Correr 30 minutos a 10km/h',
      },
    ]);
  });
});

describe('POST /tareas', () => {
  test('caso feliz: debe crear una nueva tarea y responder con status 201', async () => {
    const nuevaTarea = {
      titulo: 'Aprender Supertest',
      descripcion: 'Escribir pruebas de integración con Supertest',
    };
    const response = await request(app).post('/tareas').send(nuevaTarea);

    expect(response.status).toBe(201);
    expect(response.body).toEqual({
      id: 3,
      titulo: 'Aprender Supertest',
      descripcion: 'Escribir pruebas de integración con Supertest',
      completada: false,
    });
  });

  test('caso de error: debe responder con status 400 cuando faltan campos obligatorios', async () => {
    const response = await request(app).post('/tareas').send({ titulo: 'Sin descripción' });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      mensaje: 'Faltan campos obligatorios',
    });
  });
});

describe('Servicio de tareas', () => {
  test('limpiarTareas debe vaciar el arreglo de tareas', () => {
    limpiarTareas();
    expect(obtenerTodasLasTareas()).toEqual([]);
  });
});
