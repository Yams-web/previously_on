# 🎬 Projet FastAPI + Next.js

Ce projet est une application composée d’un **backend** (FastAPI) et d’un **frontend** (Next.js).  
- Le **backend** tourne sur le port **8000**  
- Le **frontend** tourne sur le port **3000**

---

## 🚀 Prérequis

Avant de commencer, assurez-vous d’avoir installé :  
- [Python 3.10+](https://www.python.org/downloads/)  
- [Node.js 18+](https://nodejs.org/) et **npm**  
- [Git](https://git-scm.com/)  

---

## ⚙️ Configuration des variables d’environnement

1. Copiez le fichier `.env.example` en `.env` dans le dossier backend :  
```bash
cd server
cp .env.example .env
```

## ⚙️ Lancer le backend(FastAPI)

# Linux/MAC

```bash
python3 -m venv venv
source venv/bin/activate
```

# Windows

```bash
python -m venv venv
venv\Scripts\activate
```

## Installer les dépendances

```bash
cd server
pip install -r requirements.txt
```

## Lancer le serveur 

```bash
uvicorn main:app --reload --port 8000
```


## ⚙️ Lancer le frontend(Next.js)

# Installer les dépendances

```bash
cd client
npm install
```

# Lancer l'application

```bash
npm run dev
```


## ✅ Vérification

Ouvrez le navigateur sur http://localhost:3000
pour voir le frontend.

Testez l’API backend sur http://localhost:8000/docs
.