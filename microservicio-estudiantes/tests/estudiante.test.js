const request = require('supertest');

// Como tu microservicio ya está corriendo en el puerto 3001 gracias al comando unificado,
// le diremos a Supertest que apunte directamente a esa dirección activa.
const apiURL = 'http://localhost:3001';

describe('🧪 Pruebas Automatizadas - Microservicio de Estudiantes', () => {

    // Prueba 1: Verificar el listado general de estudiantes
    it('Debería obtener la lista de estudiantes con estado HTTP 200', async () => {
        const respuesta = await request(apiURL).get('/api/estudiantes');
        
        expect(respuesta.status).toBe(200);
        expect(Array.isArray(respuesta.body)).toBe(true); // Comprueba que la respuesta sea una lista
    });

    // Prueba 2: Verificar el control de errores al buscar un estudiante inexistente
    it('Debería retornar un estado HTTP 404 al buscar un código falso', async () => {
        const respuesta = await request(apiURL).get('/api/estudiantes/CODIGO_FALSO_XYZ_999');
        
        expect(respuesta.status).toBe(404);
        expect(respuesta.body).toHaveProperty('error'); // Comprueba que el backend devuelva un mensaje de error
    });
});