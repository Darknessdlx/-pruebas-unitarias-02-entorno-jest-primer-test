import request from 'supertest';
import app from '../src/app';

describe('GET /tareas', () => {
  test('debe responder con status 200 y el arreglo de tareas', async () => {
    const response = await request(app).get('/tareas');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body).toEqual([
      { id: 1, titulo: 'Estudiar pruebas', completada: false },
      { id: 2, titulo: 'Hacer ejercicio', completada: true },
    ]);
  });
});

describe('POST /tareas', () => {
  test('caso feliz: debe crear una nueva tarea y responder con status 201', async () => {
    const nuevaTarea = { titulo: 'Aprender Supertest', completada: false };
    const response = await request(app).post('/tareas').send(nuevaTarea);

    expect(response.status).toBe(201);
    expect(response.body).toEqual({
      id: 3,
      titulo: 'Aprender Supertest',
      completada: false,
    });
  });

  test('caso de error: debe responder con status 400 cuando falta el título', async () => {
    const response = await request(app).post('/tareas').send({});

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: 'El título es obligatorio',
    });
  });
});
