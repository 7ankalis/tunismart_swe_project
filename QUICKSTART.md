# Guide de Démarrage Rapide - TuniSmart

## 🚀 Démarrage en 5 minutes

### Étape 1: Vérifier les prérequis
- Node.js installé (v14+)
- MongoDB en cours d'exécution sur `localhost:27017`
- MySQL en cours d'exécution sur `localhost:3306`

### Étape 2: Configuration du Backend

```bash
cd backend

# Installer les dépendances
npm install

# Éditer le fichier .env avec vos credentials MySQL
# Exemple:
# MYSQL_PASSWORD=root_password
```

### Étape 3: Démarrage du Backend

```bash
# Mode développement (avec rechargement automatique)
npm run dev

# Ou mode production
npm start
```

Vous devriez voir:
```
MongoDB connected successfully
MySQL pool created successfully
TuniSmart Backend running on port 5001
```

### Étape 4: Configuration du Frontend

```bash
cd frontend

# Installer les dépendances
npm install
```

### Étape 5: Démarrage du Frontend

```bash
npm start
```

L'application s'ouvrira sur `http://localhost:3000`

## 📱 Utilisation

### Signaler un Incident
1. Cliquez sur "Signaler un incident" dans la navigation
2. Remplissez le formulaire:
   - **Type**: Choisissez parmi les catégories disponibles
   - **Description**: Décrivez le problème en détail
   - **Priorité**: Indiquez le niveau d'urgence
   - **Localisation**: Entrez les coordonnées GPS
3. Cliquez sur "Signaler l'incident"

### Consulter le Tableau de Bord
1. Cliquez sur "Tableau de bord" dans la navigation
2. Vous verrez:
   - Nombre total d'incidents
   - Incidents ouverts, en cours, résolus
   - Liste complète avec détails

### Données en Temps Réel
Les incidents sont mis à jour en temps réel via Socket.IO. Les changements apparaissent instantanément sur tous les clients connectés.

## 🧪 Test avec cURL

### Créer un incident
```bash
curl -X POST http://localhost:5001/api/incidents \
  -H "Content-Type: application/json" \
  -d '{
    "type": "éclairage public",
    "description": "Lampadaire cassé à la place centrale",
    "priority": "élevée",
    "source": "citoyen",
    "coordinates": {
      "latitude": 36.8065,
      "longitude": 10.1567
    }
  }'
```

### Récupérer tous les incidents
```bash
curl http://localhost:5001/api/incidents
```

### Mettre à jour un incident (remplacer :id par l'ID réel)
```bash
curl -X PATCH http://localhost:5001/api/incidents/:id \
  -H "Content-Type: application/json" \
  -d '{
    "status": "résolu"
  }'
```

## 🔧 Dépannage

### Erreur de connexion MongoDB
- Vérifiez que MongoDB est en cours d'exécution
- Vérifiez le `MONGO_URI` dans le fichier `.env`

### Erreur de connexion MySQL
- Vérifiez que MySQL est en cours d'exécution
- Vérifiez les credentials dans le fichier `.env`
- Assurez-vous que la base de données existe

### Socket.IO ne se connecte pas
- Vérifiez que le serveur backend est démarré
- Vérifiez que le port 5001 est accessible
- Vérifiez la console du navigateur pour les erreurs CORS

### Port déjà utilisé
Le backend utilise le port 5001 par défaut. Si le port est utilisé:
```bash
# Sur Linux/Mac - trouver et tuer le processus
lsof -ti:5001 | xargs kill -9

# Sur Windows
netstat -ano | findstr :5001
taskkill /PID <PID> /F
```

## 📊 Types d'Incidents Disponibles

| Type | Service Assigné |
|------|-----------------|
| 🔦 Éclairage public | Service Électricité |
| 🚦 Feux de circulation | Service Trafic |
| 💨 Qualité de l'air | Service Environnement |
| 🛣️ Voirie | Service Voirie |

## 📝 Statuts d'Incidents

| Statut | Couleur | Signification |
|--------|--------|---------------|
| Ouvert | Orange | En attente de traitement |
| En cours | Bleu | En cours de traitement |
| Résolu | Vert | Problème résolu |

## 📚 Documentation Complète

Voir [README.md](../README.md) pour la documentation complète.

## 🆘 Besoin d'aide?

1. Consultez les logs du serveur backend
2. Vérifiez la console du navigateur (F12)
3. Vérifiez que toutes les prérequis sont installées
4. Assurez-vous que les ports 3000 et 5001 sont disponibles
