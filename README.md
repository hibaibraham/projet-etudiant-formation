# Gestion Étudiants & Formations — MEAN Stack

Projet réalisé dans le cadre du module MEAN Stack   
**Sujet choisi : Projet 3 — Gestion d'étudiants et formations**

---

## Stack technique

- **MongoDB** — Base de données
- **Express** — API REST
- **Angular 17** — Frontend (standalone components, Bootstrap 5)
- **Node.js** — Environnement serveur

---

## Structure du projet

```
projet-etudiants/
├── backend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── controllers/
│   │   │   │   ├── etudiant.controller.js
│   │   │   │   └── formation.controller.js
│   │   │   ├── models/
│   │   │   │   ├── etudiant.model.js
│   │   │   │   └── formation.model.js
│   │   │   └── routes/
│   │   │       └── routes.js
│   │   ├── config/
│   │   │   └── config.js
│   │   └── database/
│   │       └── db.config.js
│   ├── .env
│   ├── index.js
│   └── package.json
│
└── frontend/
    └── src/
        ├── app/
        │   ├── header/
        │   ├── services/
        │   │   ├── etudiant.service.ts
        │   │   └── formation.service.ts
        │   ├── gestion-etudiant/
        │   ├── ajout-etudiant/
        │   ├── edit-etudiant/
        │   ├── detail-etudiant/
        │   ├── gestion-formation/
        │   ├── ajout-formation/
        │   ├── edit-formation/
        │   ├── app.component.ts/html/css
        │   ├── app.config.ts
        │   └── app.routes.ts
        ├── environments/
        │   └── environments.ts
        └── styles.css
```

---

## Installation & Lancement

### Prérequis
- Node.js >= 18
- MongoDB en cours d'exécution sur `localhost:27017`
- Angular CLI : `npm install -g @angular/cli`

### Backend

```bash
cd backend
npm install
# Vérifier le fichier .env :
# DATABASE_URL=mongodb://0.0.0.0:27017/etudiants_db
# PORT=3001
npm start
```

Le backend démarre sur **http://localhost:3001**

### Frontend

```bash
cd frontend
npm install
ng serve
```

Le frontend démarre sur **http://localhost:4200**

---

## Routes API

### Formations
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /api/formations | Liste toutes les formations |
| GET | /api/formations/:id | Détail d'une formation |
| POST | /api/formations | Créer une formation |
| PUT | /api/formations/:id | Modifier une formation |
| DELETE | /api/formations/:id | Supprimer une formation |

### Étudiants
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /api/etudiants | Liste tous les étudiants |
| GET | /api/etudiants?nom=ali | Recherche par nom/prénom |
| GET | /api/etudiants?formation=ID | Filtre par formation |
| GET | /api/etudiants/:id | Détail d'un étudiant |
| POST | /api/etudiants | Créer un étudiant |
| PUT | /api/etudiants/:id | Modifier un étudiant |
| DELETE | /api/etudiants/:id | Supprimer un étudiant |

---

## Fonctionnalités

-  CRUD complet étudiants
-  CRUD complet formations
-  Affectation étudiant ↔ formation
-  Recherche par nom/prénom
-  Filtrage par formation
-  Page détail étudiant
-  Formulaires réactifs avec validation
-  Confirmation avant suppression
-  populate() formation dans les réponses étudiant
-  Gestion d'erreurs (champ manquant, email dupliqué, ID inexistant)
