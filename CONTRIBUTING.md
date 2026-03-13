# 🤝 Guide de Contribution - TuniSmart

Merci de contribuer au projet TuniSmart! Ce guide explique les conventions et bonnes pratiques.

---

## 📋 Table des Matières

1. [Conventions de Code](#-conventions-de-code)
2. [Structure des Commits](#-structure-des-commits)
3. [Pull Requests](#-pull-requests)
4. [Bonnes Pratiques](#-bonnes-pratiques)
5. [Workflow de Développement](#-workflow-de-développement)

---

## 🎯 Conventions de Code

### Nommage des Variables

#### JavaScript
```javascript
// ✅ Bon - camelCase
const currentIncidents = [];
const getUserData = () => { };
const isLoading = true;

// ❌ Mauvais
const current_incidents = [];
const get_user_data = () => { };
const IS_LOADING = true;
```

#### React Components
```javascript
// ✅ Bon - PascalCase
const IncidentForm = () => { };
const DashboardPage = () => { };

// ❌ Mauvais
const incidentForm = () => { };
const dashboard_page = () => { };
```

#### CSS Files
```css
/* ✅ Bon - kebab-case */
.incident-form { }
.status-badge { }

/* ❌ Mauvais */
.incidentForm { }
.statusBadge { }
```

#### Constantes
```javascript
// ✅ Bon - UPPERCASE
const MAX_INCIDENTS = 100;
const API_BASE_URL = 'http://localhost:5001/api';

// ❌ Mauvais
const max_incidents = 100;
const apiBaseUrl = 'http://localhost:5001/api';
```

### Commentaires

#### En-Tête de Fonction
```javascript
/**
 * Crée un nouvel incident
 * @param {Object} incidentData - Données de l'incident
 * @param {string} incidentData.type - Type d'incident
 * @param {string} incidentData.description - Description
 * @returns {Promise<Object>} L'incident créé
 * @throws {Error} Si la validation échoue
 */
async function createIncident(incidentData) {
  // ...
}
```

#### Commentaires Inline
```javascript
// Vérifier si un incident est urgent
if (incident.priority === 'élevée' && incident.status === 'ouvert') {
  // Alerter les administrateurs
  notifyAdmins(incident);
}
```

#### À Éviter
```javascript
// ❌ Commentaires évidents
const name = 'John'; // Affecter John à la variable name
```

### Formatage du Code

#### Indentation
```javascript
// ✅ Utiliser 2 espaces (configuré dans le projet)
const obj = {
  name: 'John',
  age: 30,
};

// ❌ Ne pas mélanger espaces/tabs ou 4 espaces
const obj = {
    name: 'John',
    age: 30,
};
```

#### Longueur des Lignes
```javascript
// ✅ Optimiser la longueur (max 80-100 caractères)
const incident = {
  type: 'éclairage public',
  description: 'Lampadaire cassé',
};

// ❌ Trop long
const incident = { type: 'éclairage public', description: 'Lampadaire cassé', priority: 'élevée', source: 'citoyen' };
```

---

## 📝 Structure des Commits

### Format Standard

```
[TYPE] Subject (50 caractères max)

Description détaillée (72 caractères max par ligne)
- Point 1
- Point 2

Fixes #123
```

### Types de Commits

| Type | Description | Exemple |
|------|-------------|---------|
| **feat** | Nouvelle fonctionnalité | `feat: ajouter filtrage des incidents` |
| **fix** | Correction de bug | `fix: corriger validation formulaire` |
| **docs** | Documentation | `docs: mettre à jour README` |
| **style** | Formatage, CSS | `style: ajouter styles composant Form` |
| **refactor** | Refactorisation | `refactor: simplifier logique controller` |
| **perf** | Optimisation | `perf: optimiser requête MongoDB` |
| **test** | Tests | `test: ajouter tests incidents` |
| **chore** | Maintenance | `chore: mettre à jour dépendances` |

### Exemples de Commits

#### ✅ Bon Commit
```
feat: ajouter système de commentaires sur incidents

- Ajouter schéma Comment à MongoDB
- Créer endpoint POST /comments
- Ajouter composant CommentForm
- Émettre events Socket.IO pour nouveaux commentaires

Fixes #42
```

#### ❌ Mauvais Commit
```
update code
```

### Règles de Commit

1. **Un commit = une tâche logique**
   - ❌ Ne pas mélanger feat + fix dans un même commit
   - ✅ Trois commits séparés si trois tâches différentes

2. **Message clair et concis**
   - ❌ "fixed stuff", "updated things"
   - ✅ "fix: corriger validation email en formulaire"

3. **Impératif dans le sujet**
   - ❌ "Added feature", "Fixed bug"
   - ✅ "Add feature", "Fix bug"

4. **Pas de modifications non-pertinentes**
   - ❌ Inclure du code whitespace ou refactoring
   - ✅ Commit clean et focalisé

---

## 🔄 Pull Requests

### Template de PR

```markdown
## Description
Brève description de ce qui est changé et pourquoi.

## Type
- [ ] Bug fix
- [ ] Feature
- [ ] Documentation
- [ ] Refactor
- [ ] Performance

## Checklist
- [ ] Code testé localement
- [ ] Documentation mise à jour
- [ ] Pas de console.log non-intentionnels
- [ ] Respecte les conventions du projet
- [ ] Commits sont bien structurés

## Screenshots (si applicable)
Ajouter des screenshots pour les changements UI.

## Tests
Décrire les tests effectués pour valider les changements.

## Notes Additionnelles
Toute information pertinente pour le reviewer.
```

### Bonnes Pratiques de PR

1. **Taille modérée**
   - ✅ 200-400 lignes par PR
   - ❌ 1000+ lignes

2. **Titre clair**
   - ❌ "Update", "Fix issue"
   - ✅ "fix: valider coordonnées GPS formulaire"

3. **Description détaillée**
   - Expliquer le problème
   - Expliquer la solution
   - Lister les tests effectués

4. **Avant de soumettre**
   ```bash
   # Vérifier les erreurs
   npm run lint
   
   # Exécuter les tests
   npm test
   
   # Vérifier le build
   npm run build
   ```

---

## ✨ Bonnes Pratiques

### Code Quality

#### Backend
```javascript
// ✅ Bon - Gestion d'erreurs appropriée
async createIncident(req, res) {
  try {
    // Validation
    if (!req.body.type) {
      return res.status(400).json({ error: 'Type requis' });
    }
    
    // Logique
    const incident = await Incident.create(req.body);
    
    // Réponse
    res.status(201).json(incident);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
}
```

#### Frontend
```javascript
// ✅ Bon - Hooks React correctement utilisés
const [incidents, setIncidents] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState('');

useEffect(() => {
  // Nettoyer les listeners
  const cleanup = () => {
    socket.off('new_incident');
  };
  
  socket.on('new_incident', handleNewIncident);
  return cleanup;
}, []);
```

### Performance

```javascript
// ✅ Bon - Utiliser les hooks d'optimisation
const IncidentList = React.memo(({ incidents }) => {
  return (
    <ul>
      {incidents.map(incident => (
        <IncidentItem key={incident._id} incident={incident} />
      ))}
    </ul>
  );
});
```

### Sécurité

```javascript
// ❌ Dangereux - XSS vulnerability
<div>{sanitizeHtml(userInput)}</div>

// ✅ Sûr - React échappe automatiquement
<div>{userInput}</div>

// ❌ Dangereux - Ne pas exposer les secrets
console.log(process.env.MYSQL_PASSWORD);

// ✅ Sûr - Utiliser les logs de debug
if (process.env.NODE_ENV === 'development') {
  console.debug('Debug info');
}
```

---

## 🔧 Workflow de Développement

### Branches

```
main (production)
  ↓
develop (intégration)
  ↓
feature/incident-filtering (développement)
```

### Créer une Feature

```bash
# 1. Actualiser la branche develop
git checkout develop
git pull origin develop

# 2. Créer une branche feature
git checkout -b feature/ma-feature

# 3. Développer
# ... faire les modifications ...

# 4. Committer
git add .
git commit -m "feat: description de la feature"

# 5. Pousser
git push origin feature/ma-feature

# 6. Créer une Pull Request sur GitHub
```

### Avant de Pusher

```bash
# Vérifier les erreurs
npm run lint

# Tester le projet
npm test

# Vérifier le build
npm run build

# Vérifier la taille des fichiers
du -sh node_modules/ dist/ build/
```

### Après Merge

```bash
# Nettoyer la branche locale
git branch -d feature/ma-feature

# Nettoyer sur le serveur
git push origin --delete feature/ma-feature

# Mettre à jour local
git checkout develop
git pull origin develop
```

---

## 📚 Ressources

### Outils
- **ESLint** - Vérifier la syntaxe
- **Prettier** - Formater automatiquement
- **Jest** - Tests unitaires
- **Postman** - Tester l'API

### Lectures
- [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
- [Git Workflow](https://git-scm.com/book/en/v2)
- [JavaScript Best Practices](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [React Hooks Guide](https://react.dev/reference/react/hooks)

---

## ❓ Questions?

1. Consultez la documentation (voir [INDEX.md](./INDEX.md))
2. Cherchez dans les commits existants
3. Ouvrez une issue sur GitHub
4. Consultez les contributeurs

---

## 🙌 Merci de Contribuer!

Votre aide rend TuniSmart meilleur pour tous!

**Happy Coding! 🚀**
