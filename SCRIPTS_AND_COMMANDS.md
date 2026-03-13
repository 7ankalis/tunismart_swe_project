# Scripts et Commandes Utiles - TuniSmart

## ✅ Vérifier l'Installation

### 1. Vérifier les dépendances du backend
```bash
cd backend
npm list
```

Devrait montrer:
- express ✓
- cors ✓
- dotenv ✓
- mongoose ✓
- mysql2 ✓
- socket.io ✓
- nodemon ✓

### 2. Vérifier les dépendances du frontend
```bash
cd frontend
npm list
```

Devrait montrer:
- react ✓
- react-dom ✓
- react-router-dom ✓
- axios ✓
- socket.io-client ✓
- react-scripts ✓

## 🧪 Test de Connectivité

### Test du Backend
```bash
# Vérifier que le backend est accessible
curl http://localhost:5001/api/health

# Résultat attendu:
# {"status":"OK","message":"TuniSmart Backend is running"}
```

### Test de la Création d'Incident
```bash
curl -X POST http://localhost:5001/api/incidents \
  -H "Content-Type: application/json" \
  -d '{
    "type": "éclairage public",
    "description": "Test incident",
    "priority": "moyenne",
    "source": "citoyen",
    "coordinates": {
      "latitude": 36.8065,
      "longitude": 10.1567
    }
  }'
```

### Test de Récupération
```bash
# Récupérer tous les incidents
curl http://localhost:5001/api/incidents

# Récupérer un incident spécifique (remplacer :id)
curl http://localhost:5001/api/incidents/<id>
```

### Test de Mise à Jour
```bash
# Mettre à jour le statut (remplacer :id)
curl -X PATCH http://localhost:5001/api/incidents/<id> \
  -H "Content-Type: application/json" \
  -d '{"status": "résolu"}'
```

## 🔍 Débogage

### Logs du Backend
```bash
# Dans le terminal du backend
# Vous verrez les logs comme:
# MongoDB connected successfully
# MySQL pool created successfully
# TuniSmart Backend running on port 5001
# New client connected: socket_id
```

### Logs du Frontend
```bash
# Ouvrir la console du navigateur (F12 ou Cmd+Option+I)
# Vous verrez les logs de Socket.IO:
# Socket connected
# New incident received
# Incident updated
```

### Vérifier les Ports
```bash
# Linux/Mac
lsof -i :5001    # Backend
lsof -i :3000    # Frontend (React)

# Windows
netstat -ano | findstr :5001
netstat -ano | findstr :3000
```

### Vérifier MongoDB
```bash
# Connexion
mongo mongodb://localhost:27017/TuniSmartDB

# Lister les collections
show collections

# Voir les incidents
db.incidents.find().pretty()
```

### Vérifier MySQL
```bash
# Connexion
mysql -h localhost -u root -p

# Utiliser la base de données
USE TuniSmartUsers;

# Voir les tables
SHOW TABLES;

# Voir les services
SELECT * FROM departments;
```

## 📦 Gestion des Dépendances

### Mettre à jour les dépendances
```bash
# Frontend
cd frontend
npm update

# Backend
cd backend
npm update
```

### Nettoyer les modules
```bash
# Si des problèmes de dépendances
rm -rf node_modules package-lock.json
npm install
```

## 🌐 Variables d'Environnement

### Vérifier le fichier .env
```bash
cat backend/.env

# Devrait afficher:
# PORT=5001
# MONGO_URI=mongodb://localhost:27017/TuniSmartDB
# MYSQL_HOST=localhost
# MYSQL_USER=root
# MYSQL_PASSWORD=your_mysql_password
# MYSQL_DATABASE=TuniSmartUsers
```

## 🧹 Nettoyage

### Supprimer les builds
```bash
# Backend
rm -rf dist build logs

# Frontend
rm -rf build
```

### Réinitialiser le projet
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## 📝 Fichiers Importants à Vérifier

### Backend
- `server.js` - Le fichier principal
- `config/db.js` - Configuration des bases de données
- `.env` - Variables d'environnement (à personnaliser)
- `package.json` - Dépendances

### Frontend
- `src/App.js` - Composant principal
- `src/index.js` - Point d'entrée React
- `public/index.html` - Fichier HTML
- `package.json` - Dépendances

## 🔄 Workflow de Développement

### 1. Démarrer le backend
```bash
cd backend
npm run dev
# Terminal affichera: TuniSmart Backend running on port 5001
```

### 2. Dans un autre terminal, démarrer le frontend
```bash
cd frontend
npm start
# L'app s'ouvrira sur http://localhost:3000
```

### 3. Tester la connexion
- Ouvrir http://localhost:3000
- Vérifier la console (F12)
- Voir le message "Connected to TuniSmart Backend via Socket.IO"

### 4. Créer un incident de test
- Aller sur http://localhost:3000/submit
- Remplir le formulaire
- L'incident devrait apparaître sur http://localhost:3000 en temps réel

## 🐛 Troubleshooting Rapide

| Problème | Solution |
|----------|----------|
| MongoDB pas accessible | Vérifier que MongoDB est démarré: `mongod` |
| MySQL pas accessible | Vérifier credentials dans .env |
| Port 5001 occupé | `lsof -ti:5001 \| xargs kill -9` |
| Port 3000 occupé | `lsof -ti:3000 \| xargs kill -9` |
| Modules non installés | `rm -rf node_modules && npm install` |
| Socket.IO ne se connecte pas | Vérifier CORS dans server.js |
| Formulaire ne soumet pas | Vérifier console (F12), chercher les erreurs |

## 📚 Ressources Utiles

- Express.js: https://expressjs.com
- MongoDB/Mongoose: https://mongoosejs.com
- MySQL2: https://github.com/sidorares/node-mysql2
- Socket.IO: https://socket.io
- React: https://react.dev
- React Router: https://reactrouter.com

## ✨ Bonnes Pratiques

1. **Toujours commiter** avant de modifier du code sensible
2. **Tester localement** avant de déployer
3. **Vérifier les logs** en cas d'erreur
4. **Utiliser des variables d'environnement** pour les credentials
5. **Documenter les changements** dans le code
6. **Suivre les conventions** de nommage du projet

---

**Happy Coding! 🚀**
