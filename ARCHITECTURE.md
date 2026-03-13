# Architecture et Design Patterns - TuniSmart

## 📐 Architecture Générale

TuniSmart suit une architecture **REST API + Real-time Web** avec une séparation claire entre frontend et backend.

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React)                          │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────┐  │
│  │   Pages      │  │  Components  │  │ Services (API/IO)  │  │
│  └──────────────┘  └──────────────┘  └────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                           ↕ HTTP/WebSocket
┌─────────────────────────────────────────────────────────────┐
│                   Backend (Express.js)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────┐  │
│  │   Routes     │  │ Controllers  │  │ Models             │  │
│  └──────────────┘  └──────────────┘  └────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                           ↕
        ┌──────────────────┴──────────────────┐
        ↓                                     ↓
    MongoDB                               MySQL
   (Incidents)                    (Services, Users)
```

## 🏗️ Design Patterns Utilisés

### 1. MVC (Model-View-Controller) - Backend

- **Models** (`models/Incident.js`, `models/Department.js`): Définition des schémas et logique de données
- **Controllers** (`controllers/incidentController.js`): Logique métier et gestion des requêtes
- **Routes** (`routes/incidents.js`): Mapping des endpoints aux actions

```
Requête HTTP
    ↓
Route (POST /api/incidents)
    ↓
Controller (createIncident)
    ↓
Model (Incident.save())
    ↓
Réponse JSON
```

### 2. Component-Based Architecture - Frontend

Structure réutilisable et modulaire des interfaces:
- **Pages**: Vues complètes (DashboardPage, SubmitIncidentPage)
- **Components**: Éléments réutilisables (IncidentForm, IncidentList)
- **Services**: Logique métier (api, socket)

### 3. Observer Pattern - Real-time Updates

Socket.IO émit des événements quand les données changent:
- **Backend**: Émet `new_incident` et `incident_updated`
- **Frontend**: Écoute et met à jour l'état en temps réel

## 🔄 Flux de Données

### Signalement d'un Incident

```
Frontend                          Backend
   │                                │
   ├─[1] FormSubmit                 │
   │     (POST /api/incidents)      │
   │────────────────────────────────→
   │                                │
   │                         [2] Validation
   │                         [3] Recherche Service
   │                         [4] Sauvegarde MongoDB
   │                         [5] Emit new_incident
   │
   ←──────────[6] 201 Created────────┤
   │                                │
   [7] setState + Success Message   │
   [8] Socket: on('new_incident')   │←─[5] Broadcast à tous
   │                                │
   [9] Mise à jour liste incidents  │
```

### Mise à Jour de Statut

```
Frontend (Admin)                   Backend
   │                                │
   └─[1] PATCH /incidents/:id       →
        {status: 'résolu'}          │
                                   [2] Validation
                                   [3] Mise à jour MongoDB
                                   [4] Emit incident_updated
   [5] 200 OK                      ←
                                    [4] Broadcast à tous
   [6] setState                     │
                                    │
```

## 📦 Dépendances et Justification

### Backend

| Dépendance | Raison |
|-----------|--------|
| **express** | Framework web léger et robuste |
| **mongoose** | Abstraction pour MongoDB avec schémas |
| **mysql2** | Accès direct à MySQL avec pool de connexions |
| **socket.io** | Communication bidirectionnelle en temps réel |
| **cors** | Autoriser les requêtes cross-origin |
| **dotenv** | Gestion des variables d'environnement |

### Frontend

| Dépendance | Raison |
|-----------|--------|
| **react** | UI components réactifs |
| **react-router-dom** | Navigation entre pages |
| **axios** | Client HTTP pour les requêtes API |
| **socket.io-client** | Client Socket.IO pour les updates temps réel |
| **react-scripts** | Build tools pour React |

## 🗄️ Schémas de Base de Données

### MongoDB - Collection: incidents

```javascript
{
  _id: ObjectId,
  type: String (enum: ['éclairage public', 'feux de circulation', ...]),
  description: String,
  priority: String (enum: ['faible', 'moyenne', 'élevée']),
  status: String (enum: ['ouvert', 'en cours', 'résolu']),
  source: String (enum: ['citoyen', 'agent', 'capteur']),
  assignedTo: String (reference au service),
  location: {
    type: 'Point',
    coordinates: [longitude, latitude]
  },
  createdAt: Date,
  updatedAt: Date
}
```

### MySQL - Table: departments

```sql
CREATE TABLE departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  type VARCHAR(255) NOT NULL UNIQUE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔐 Sécurité (À Implémenter)

### Points de sécurité à ajouter:

1. **Authentification & Autorisation**
   - JWT pour login
   - Roles: citoyen, agent, admin

2. **Validation des entrées**
   - Client-side: validation de formulaire (déjà présente)
   - Server-side: validation stricte (à améliorer)

3. **Rate Limiting**
   - Limiter les possessions par adresse IP
   - Limiter les mises à jour par user

4. **HTTPS**
   - Utiliser HTTPS en production
   - Certificats SSL/TLS

5. **Variables d'Environnement**
   - Ne jamais commiter les .env
   - Utiliser des secrets management (AWS Secrets Manager, etc.)

## 🚀 Optimisations Futures

### Performance
- [ ] Cache avec Redis pour les incidents populaires
- [ ] Pagination pour la liste des incidents
- [ ] Compression gzip des réponses API
- [ ] Service Worker pour offline support

### Fonctionnalités
- [ ] Filtrage avancé des incidents
- [ ] Recherche géospatiale avec cartes
- [ ] Statistiques et analytics
- [ ] Notifications push

### Maintenabilité
- [ ] Tests unitaires (Jest, React Testing Library)
- [ ] Tests d'intégraton (Supertest)
- [ ] Documentation API (Swagger/OpenAPI)
- [ ] CI/CD pipeline

## 🧪 Exemple: Ajouter une Nouvelle Fonctionnalité

### Scénario: Ajouter des commentaires sur les incidents

#### Étape 1: Backend - Schéma MongoDB
```javascript
// models/Comment.js
const commentSchema = new Schema({
  incidentId: ObjectId,
  author: String,
  text: String,
  createdAt: Date
});
```

#### Étape 2: Backend - Controller
```javascript
// controllers/commentController.js
async addComment(req, res) {
  // Logique de validation et création
  io.emit('comment_added', comment);
}
```

#### Étape 3: Backend - Routes
```javascript
// routes/comments.js
router.post('/:incidentId', addComment);
```

#### Étape 4: Frontend - Service
```javascript
// services/api.js
export const addComment = (incidentId, text) => {
  return apiClient.post(`/comments/${incidentId}`, { text });
};
```

#### Étape 5: Frontend - Component
```javascript
// components/CommentForm.js
// Formulaire pour ajouter un commentaire
```

#### Étape 6: Frontend - Intégration
```javascript
// pages/DashboardPage.js
socket.on('comment_added', (comment) => {
  // Mettre à jour l'état
});
```

## 📚 Conventions de Code

### Naming
- **camelCase** pour les variables et fonctions
- **PascalCase** pour les composants React et classes
- **kebab-case** pour les fichiers CSS
- **UPPERCASE** pour les constantes

### Structures de Dossiers
- Chaque composant dans son propre dossier avec CSS
- Models groupés par type (MongoDB vs MySQL)
- Routes séparées par ressource

### Comments
```javascript
/**
 * Description brève
 * @param {type} paramName - Description du paramètre
 * @returns {type} Description du retour
 */
```

## 🔗 Flow d'Erreur

Les erreurs sont gérées à plusieurs niveaux:

1. **Frontend - Validation de formulaire** (avant envoi)
2. **API - Validation des données** (400)
3. **Database - Gestion des transactions** (500)
4. **Socket.IO - Reconnexion automatique** (3s délai)

Chaque erreur est logguée et affichée à l'utilisateur de manière claire.
