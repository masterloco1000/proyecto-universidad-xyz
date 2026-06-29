const request = require('supertest');

// MUY IMPORTANTE: El microservicio de cursos corre en el puerto 3002
const apiURL = 'http://localhost:3002';

describe('🧪 Pruebas Automatizadas - Microservicio de Cursos', () => {

    // Prueba 1: Verificar el listado general de cursos
    it('Debería obtener la lista de cursos con estado HTTP 200', async () => {
        const respuesta = await request(apiURL).get('/api/cursos');
        
        expect(respuesta.status).toBe(200);
        expect(Array.isArray(respuesta.body)).toBe(true); // Verifica que devuelva un arreglo
    });

    // Prueba 2: Verificar el control de errores al buscar un curso inexistente
    it('Debería retornar un estado HTTP 404 al buscar un código de curso falso', async () => {
        const respuesta = await request(apiURL).get('/api/cursos/CURSO_FALSO_999');
        
        expect(respuesta.status).toBe(404);
        expect(respuesta.body).toHaveProperty('error'); // Verifica que devuelva el JSON con el error
    });
});