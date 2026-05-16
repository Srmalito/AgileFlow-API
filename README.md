# AgileFlow Backend API 🚀

Este proyecto es el motor Backend de una herramienta de gestión de proyectos ágiles (tipo Jira / Trello) enfocada en la metodología **Kanban**. 

Cumple con estrictos requisitos técnicos para posiciones de Ingeniería de Software (Backend/Sistemas).

## 🛠️ Competencias Técnicas Demostradas

* **Lenguajes:** JavaScript (Node.js) y Bash.
* **Base de Datos:** SQLite (Manejo de consultas asíncronas y tablas relacionales).
* **Enfoques de trabajo ágiles:** La arquitectura modela un flujo de trabajo **Scrum/Kanban**, gestionando tareas bajo los estados estrictos de `To Do`, `In Progress` y `Done` (similar a Jira o Confluence).
* **Sistema Operativo & Automatización (Linux):** Script `setup.sh` para automatizar la instalación de dependencias y el inicio del control de versiones.
* **Control de Versiones y Proyectos:** Inicialización y commits semánticos con **Git**.

## 🚀 Instalación y Ejecución

1. Clona el repositorio e instala las dependencias:
```bash
npm install
```

2. Ejecuta el servidor en modo desarrollo:
```bash
npm run dev
```

El servidor arrancará en `http://localhost:3000` y creará la base de datos `agileflow.db` automáticamente de forma local.

## 📡 Endpoints de la API

* `GET /tasks` - Obtiene todas las tareas del tablero Kanban.
* `POST /tasks` - Crea una nueva tarea (Por defecto entra en "To Do").
  * *Body:* `{ "title": "Configurar Servidor", "description": "Instalar dependencias en Linux" }`
* `PUT /tasks/:id/status` - Mueve la tarjeta en el tablero.
  * *Body:* `{ "status": "In Progress" }` (Validado estrictamente).
