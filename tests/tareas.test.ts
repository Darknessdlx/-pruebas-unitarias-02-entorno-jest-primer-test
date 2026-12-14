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
