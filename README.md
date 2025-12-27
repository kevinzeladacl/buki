# Buki - Tu Biblioteca Personal

Una aplicación elegante para gestionar tu colección de libros, construida con FastAPI + SQLite + Ionic React.

## Características

- Registro e inicio de sesión de usuarios
- Añadir libros con título, autor y portada
- Marcar si tienes el libro en formato físico y/o digital
- Registrar tu progreso de lectura (página actual)
- Filtrar por estado: Por leer, Leyendo, Leídos
- Estadísticas de tu biblioteca
- Diseño moderno y elegante

## Requisitos

- Python 3.8+
- Node.js 18+

## Instalación

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Frontend

```bash
cd frontend
npm install
```

## Ejecución

### 1. Iniciar el Backend (Terminal 1)

```bash
cd backend
source venv/bin/activate  # En Windows: venv\Scripts\activate
uvicorn app.main:app --reload --port 8000
```

El API estará disponible en http://localhost:8000
Documentación: http://localhost:8000/docs

### 2. Iniciar el Frontend (Terminal 2)

```bash
cd frontend
npm run dev
```

La app estará disponible en http://localhost:5173

## Uso

1. Abre http://localhost:5173 en tu navegador
2. Crea una cuenta en la página de registro
3. Inicia sesión
4. Añade libros con el botón +
5. Desliza las tarjetas de libro para editar o eliminar

## API Endpoints

- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/login` - Inicio de sesión
- `GET /api/auth/me` - Obtener usuario actual
- `GET /api/books/` - Listar libros
- `POST /api/books/` - Crear libro
- `GET /api/books/{id}` - Obtener libro
- `PUT /api/books/{id}` - Actualizar libro
- `DELETE /api/books/{id}` - Eliminar libro
- `GET /api/books/stats/summary` - Estadísticas
