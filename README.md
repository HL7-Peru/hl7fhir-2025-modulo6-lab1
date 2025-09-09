🧪 Laboratorio: CRUD + History en un Servidor FHIR
🎯 Objetivo
Que los estudiantes aprendan a interactuar con un servidor FHIR usando operaciones CRUD (Create, Read, Update, Delete) y History, entendiendo cómo se gestiona la trazabilidad clínica de los datos.
________________________________________
📖 Contexto del ejercicio
Estamos en una clínica dental universitaria que está digitalizando sus procesos clínicos.
Queremos:
1.	Registrar un procedimiento clínico (ej. exodoncia).
2.	Consultar la información guardada.
3.	Actualizarla si el odontólogo añade nuevos detalles.
4.	Revisar el historial de cambios para asegurar trazabilidad.
👉 El servidor de práctica será el HAPI FHIR público:
https://hapi.fhir.org/baseR5
________________________________________
🔧 Actividades paso a paso
1. CREATE – Registrar un procedimiento
📌 Endpoint:
POST https://hapi.fhir.org/baseR5/Procedure
Content-Type: application/fhir+json
📌 Body:
{
  "resourceType": "Procedure",
  "status": "completed",
  "code": {
    "coding": [
      {
        "system": "http://snomed.info/sct",
        "code": "55162003",
        "display": "Extracción de diente (procedimiento)"
      }
    ],
    "text": "Exodoncia"
  },
  "subject": {
    "reference": "Patient/example"
  },
  "performedDateTime": "2025-09-08T10:00:00+02:00",
  "note": [
    {
      "text": "Exodoncia de paciente en clínica universitaria"
    }
  ]
}
👉 Respuesta esperada: 201 Created con un Location como:
https://hapi.fhir.org/baseR5/Procedure/1234567/_history/1
________________________________________
2. READ – Consultar el procedimiento
📌 Endpoint:
GET https://hapi.fhir.org/baseR5/Procedure/1234567
________________________________________
3. UPDATE – Modificar el procedimiento (ej. añadir pieza dental)
📌 Endpoint:
PUT https://hapi.fhir.org/baseR5/Procedure/1234567
Content-Type: application/fhir+json
📌 Body:
{
  "resourceType": "Procedure",
  "id": "1234567",
  "status": "completed",
  "code": {
    "coding": [
      {
        "system": "http://snomed.info/sct",
        "code": "55162003",
        "display": "Extracción de diente (procedimiento)"
      }
    ],
    "text": "Exodoncia"
  },
  "subject": {
    "reference": "Patient/example"
  },
  "performedDateTime": "2025-09-08T10:00:00+02:00",
  "note": [
    {
      "text": "Exodoncia de la pieza 1.6"
    }
  ]
}
________________________________________
4. SEARCH – Consultar todos los procedimientos de un paciente
📌 Endpoint:
GET https://hapi.fhir.org/baseR5/Procedure?patient=example
________________________________________
5. DELETE – Eliminar un procedimiento (opcional)
📌 Endpoint:
DELETE https://hapi.fhir.org/baseR5/Procedure/1234567
________________________________________
6. HISTORY (Recurso específico) – Ver historial del procedimiento
📌 Endpoint:
GET https://hapi.fhir.org/baseR5/Procedure/1234567/_history
👉 Aquí deben aparecer al menos dos versiones:
•	v1 → creación inicial
•	v2 → actualización con nueva nota
________________________________________
7. HISTORY (Colección completa) – Ver historial de todos los procedimientos
📌 Endpoint:
GET https://hapi.fhir.org/baseR5/Procedure/_history

Evidencias a enviar para el laboratorio:
Capturas de pantalla (mínimo 1 por operación)
•	Create → Pantalla de Postman/cURL con la petición y el 201 Created.
•	Read → JSON recuperado mostrando el recurso con su id.
•	Update → JSON actualizado con la nueva nota.
•	History → Resultado del GET .../_history mostrando al menos 2 versiones del recurso.

