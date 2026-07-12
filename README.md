# Office HR Management

**Office HR Management** est un projet complet de gestion des employés, construit avec un backend Laravel et un frontend Angular.

## Description

Gérez facilement les informations de vos employés à partir d'une interface intuitive, rapide et sécurisée. Le projet propose un espace de connexion/inscription, un tableau de bord et une gestion complète des employés (ajout, édition, suppression, liste).

## Fonctionnalités

- Authentification des utilisateurs (login / inscription)
- Dashboard utilisateur
- Gestion CRUD des employés
- Protection des routes sécurisées avec authentification
- Interface responsive et moderne
- Architecture séparée : frontend Angular + backend Laravel

## Technologies utilisées

- Frontend : Angular 16
- Backend : Laravel 10
- Base de données : MySQL
- Authentification : Laravel Sanctum
- Proxy Angular pour appels API vers Laravel

## Structure du projet

- `my-first-project/` : application frontend Angular
- `office-app/` : application backend Laravel

## Installation

### 1. Installer les dépendances du backend

```bash
cd "c:\Users\Lenovo\Downloads\Copie de office\office\office-app"
composer install
cp .env.example .env
php artisan key:generate
```

Configurer ensuite la base de données dans le fichier `.env` :

```dotenv
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel
DB_USERNAME=root
DB_PASSWORD=
```

Puis lancer les migrations :

```bash
php artisan migrate
```

### 2. Installer les dépendances du frontend

```bash
cd "c:\Users\Lenovo\Downloads\Copie de office\office\my-first-project"
npm install
```

### 3. Lancer les serveurs

- Backend Laravel :

```bash
cd "c:\Users\Lenovo\Downloads\Copie de office\office\office-app"
php artisan serve --host=127.0.0.1 --port=8000
```

- Frontend Angular :

```bash
cd "c:\Users\Lenovo\Downloads\Copie de office\office\my-first-project"
npm start
```

## Points importants

- Le frontend utilise `proxy.conf.json` pour rediriger les requêtes `/api` vers `http://127.0.0.1:8000`
- Après inscription ou connexion, l'utilisateur est redirigé vers le tableau de bord
- Le bouton "Ajouter un employé" amène vers la page de gestion des employés

## Usage

1. Ouvrez `http://localhost:4200`
2. Inscrivez un nouveau compte ou connectez-vous
3. Accédez au tableau de bord
4. Cliquez sur "Ajouter un employé" pour voir et modifier la liste des employés

## Auteur

- GitHub : `achourroua123-hash`

## Remarques

Ce dépôt contient une application SPA Angular connectée à une API Laravel. Le projet est conçu pour être un système de gestion du personnel simple et professionnel.
