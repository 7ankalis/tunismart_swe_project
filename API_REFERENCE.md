# API Reference - TuniSmart

## Base URL
```
http://localhost:5001/api
```

## Authentication
Aucune authentification requise pour cette version (à ajouter en production)

---

## Endpoints

### 1️⃣ GET /incidents

#### Description
Récupère la liste de tous les incidents

#### Méthode HTTP
`GET`

#### URL
```
http://localhost:5001/api/incidents
```

#### Paramètres
Aucun

#### Réponse Succès (200 OK)
```json
{
  "success": true,
  "data": [
    {
      "_id": "65e4d8f12c3a4b5c6d7e8f9a",
      "type": "éclairage public",
      "description": "Lampadaire défaillant avenue de la gare",
      "priority": "moyenne",
      "status": "ouvert",
      "source": "citoyen",
      "assignedTo": "Service Électricité",
      "location": {
        "type": "Point",
        "coordinates": [10.1567, 36.8065]
      },
      "createdAt": "2024-03-04T10:30:00.000Z",
      "updatedAt": "2024-03-04T10:30:00.000Z"
    },
    {
      "_id": "65e4d8f12c3a4b5c6d7e8f9b",
      "type": "feux de circulation",
      "description": "Feu rouge défaillant place centrale",
      "priority": "élevée",
      "status": "en cours",
      "source": "agent",
      "assignedTo": "Service Trafic",
      "location": {
        "type": "Point",
        "coordinates": [10.1580, 36.8075]
      },
      "createdAt": "2024-03-04T09:15:00.000Z",
      "updatedAt": "2024-03-04T10:20:00.000Z"
    }
  ]
}
```

#### Réponse Erreur
```json
{
  "success": false,
  "message": "Error fetching incidents",
  "error": "Database connection failed"
}
```

#### Exemple cURL
```bash
curl -X GET http://localhost:5001/api/incidents
```

---

### 2️⃣ POST /incidents

#### Description
Crée un nouvel incident

#### Méthode HTTP
`POST`

#### URL
```
http://localhost:5001/api/incidents
```

#### Headers
```
Content-Type: application/json
```

#### Body
```json
{
  "type": "éclairage public",
  "description": "Lampadaire cassé coin de la rue",
  "priority": "moyenne",
  "source": "citoyen",
  "coordinates": {
    "latitude": 36.8065,
    "longitude": 10.1567
  }
}
```

#### Paramètres Body

| Paramètre | Type | Requis | Description |
|----------|------|--------|-------------|
| `type` | String | ✅ | Type d'incident: `éclairage public`, `feux de circulation`, `qualité de l'air`, `voirie` |
| `description` | String | ✅ | Description détaillée du problème |
| `priority` | String | ❌ | Priorité: `faible`, `moyenne`, `élevée` (default: `moyenne`) |
| `source` | String | ✅ | Source: `citoyen`, `agent`, `capteur` |
| `coordinates` | Object | ✅ | Coordonnées GPS |
| `coordinates.latitude` | Number | ✅ | Latitude (format décimal) |
| `coordinates.longitude` | Number | ✅ | Longitude (format décimal) |

#### Réponse Succès (201 Created)
```json
{
  "success": true,
  "message": "Incident created successfully",
  "data": {
    "_id": "65e4d8f12c3a4b5c6d7e8f9c",
    "type": "éclairage public",
    "description": "Lampadaire cassé coin de la rue",
    "priority": "moyenne",
    "status": "ouvert",
    "source": "citoyen",
    "assignedTo": "Service Électricité",
    "location": {
      "type": "Point",
      "coordinates": [10.1567, 36.8065]
    },
    "createdAt": "2024-03-04T11:45:00.000Z",
    "updatedAt": "2024-03-04T11:45:00.000Z"
  }
}
```

#### Réponse Erreur (400 Bad Request)
```json
{
  "success": false,
  "message": "Missing required fields: type, description, source, coordinates"
}
```

#### Réponse Erreur (500 Server Error)
```json
{
  "success": false,
  "message": "Error creating incident",
  "error": "Database error"
}
```

#### Exemple cURL
```bash
curl -X POST http://localhost:5001/api/incidents \
  -H "Content-Type: application/json" \
  -d '{
    "type": "éclairage public",
    "description": "Lampadaire cassé coin de la rue",
    "priority": "moyenne",
    "source": "citoyen",
    "coordinates": {
      "latitude": 36.8065,
      "longitude": 10.1567
    }
  }'
```

#### Exemple JavaScript (Fetch)
```javascript
fetch('http://localhost:5001/api/incidents', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    type: 'éclairage public',
    description: 'Lampadaire cassé',
    priority: 'moyenne',
    source: 'citoyen',
    coordinates: {
      latitude: 36.8065,
      longitude: 10.1567
    }
  })
})
.then(res => res.json())
.then(data => console.log(data));
```

---

### 3️⃣ PATCH /incidents/{id}

#### Description
Met à jour le statut d'un incident existant

#### Méthode HTTP
`PATCH`

#### URL
```
http://localhost:5001/api/incidents/:id
```

#### Paramètres URL

| Paramètre | Type | Description |
|----------|------|-------------|
| `id` | String | ID ObjectId de l'incident MongoDB |

#### Headers
```
Content-Type: application/json
```

#### Body
```json
{
  "status": "résolu"
}
```

#### Paramètres Body

| Paramètre | Type | Requis | Description |
|----------|------|--------|-------------|
| `status` | String | ✅ | Nouveau statut: `ouvert`, `en cours`, `résolu` |

#### Réponse Succès (200 OK)
```json
{
  "success": true,
  "message": "Incident status updated successfully",
  "data": {
    "_id": "65e4d8f12c3a4b5c6d7e8f9c",
    "type": "éclairage public",
    "description": "Lampadaire cassé coin de la rue",
    "priority": "moyenne",
    "status": "résolu",
    "source": "citoyen",
    "assignedTo": "Service Électricité",
    "location": {
      "type": "Point",
      "coordinates": [10.1567, 36.8065]
    },
    "createdAt": "2024-03-04T11:45:00.000Z",
    "updatedAt": "2024-03-04T12:00:00.000Z"
  }
}
```

#### Réponse Erreur (400 Bad Request)
```json
{
  "success": false,
  "message": "Invalid status. Must be one of: ouvert, en cours, résolu"
}
```

#### Réponse Erreur (404 Not Found)
```json
{
  "success": false,
  "message": "Incident not found"
}
```

#### Exemple cURL
```bash
curl -X PATCH http://localhost:5001/api/incidents/65e4d8f12c3a4b5c6d7e8f9c \
  -H "Content-Type: application/json" \
  -d '{"status": "résolu"}'
```

#### Exemple JavaScript (Axios)
```javascript
import axios from 'axios';

axios.patch('http://localhost:5001/api/incidents/65e4d8f12c3a4b5c6d7e8f9c', {
  status: 'résolu'
})
.then(response => console.log(response.data))
.catch(error => console.error(error));
```

---

## Socket.IO Events

### Server → Client

#### `new_incident`
Émis quand un nouvel incident est créé

```javascript
socket.on('new_incident', (incident) => {
  console.log('Nouvel incident:', incident);
  // {
  //   id: "65e4d8f12c3a4b5c6d7e8f9c",
  //   type: "éclairage public",
  //   description: "...",
  //   priority: "moyenne",
  //   status: "ouvert",
  //   source: "citoyen",
  //   assignedTo: "Service Électricité",
  //   coordinates: [10.1567, 36.8065],
  //   createdAt: "2024-03-04T11:45:00.000Z"
  // }
});
```

#### `incident_updated`
Émis quand un incident est mis à jour

```javascript
socket.on('incident_updated', (incident) => {
  console.log('Incident mis à jour:', incident);
  // {
  //   id: "65e4d8f12c3a4b5c6d7e8f9c",
  //   status: "résolu",
  //   type: "éclairage public",
  //   description: "...",
  //   priority: "moyenne",
  //   source: "citoyen",
  //   assignedTo: "Service Électricité",
  //   coordinates: [10.1567, 36.8065],
  //   updatedAt: "2024-03-04T12:00:00.000Z"
  // }
});
```

### Client → Server

#### `request_incidents`
Demander la liste des incidents

```javascript
socket.emit('request_incidents');
```

---

## Status Codes

| Code | Signification |
|------|---------------|
| 200 | OK - Requête réussie |
| 201 | Created - Ressource créée |
| 400 | Bad Request - Erreur de validation |
| 404 | Not Found - Ressource non trouvée |
| 500 | Internal Server Error - Erreur serveur |

---

## Énumérations

### Types d'Incidents
- `éclairage public` → Service Électricité
- `feux de circulation` → Service Trafic
- `qualité de l'air` → Service Environnement
- `voirie` → Service Voirie

### Priorités
- `faible` - Peut attendre
- `moyenne` - Normal (par défaut)
- `élevée` - Urgent

### Statuts
- `ouvert` - En attente de traitement
- `en cours` - En cours de traitement
- `résolu` - Problème résolu

### Sources
- `citoyen` - Signalement d'un citoyen
- `agent` - Signalement d'un agent municipal
- `capteur` - Données d'un capteur IoT

---

## Exemple de Flux Complet

### 1. Créer un incident
```bash
POST /api/incidents
Body: {
  type: 'éclairage public',
  description: 'Lampadaire éteint',
  source: 'citoyen',
  coordinates: { latitude: 36.8065, longitude: 10.1567 }
}
Response: 201 + incident créé
```

### 2. Récupérer les incidents
```bash
GET /api/incidents
Response: 200 + liste des incidents
```

### 3. Mettre à jour le statut
```bash
PATCH /api/incidents/{id}
Body: { status: 'résolu' }
Response: 200 + incident mis à jour
```

### 4. Recevoir les mises à jour en temps réel
```javascript
// Automatiquement via Socket.IO
socket.on('new_incident', (incident) => { ... });
socket.on('incident_updated', (incident) => { ... });
```

---

## Notes Importantes

1. Les **coordonnées** sont en format [longitude, latitude] dans MongoDB (GeoJSON standard)
2. Le service est **assigné automatiquement** en fonction du type
3. Les événements **Socket.IO** sont envoyés à TOUS les clients connectés
4. Les **timestamps** sont en UTC (format ISO 8601)
5. L'**ID Mongo** ne peut être modifié après création

---

## Rate Limiting (À Implémenter)

À ajouter en production pour éviter les abus:
- Limiter à X requêtes par IP par minute
- Limiter les créations d'incidents par utilisateur

---

## CORS

Le serveur accepte les requêtes depuis:
- `http://localhost:3000` (frontend React)
- À configurer pour production

---

## Évolution Future

- [ ] Ajouter l'authentification (JWT)
- [ ] Ajouter les filtres sur GET /incidents
- [ ] Ajouter la pagination
- [ ] Ajouter les commentaires
- [ ] Ajouter les pièces jointes
- [ ] Ajouter l'historique des modifications
- [ ] Ajouter les webhooks
