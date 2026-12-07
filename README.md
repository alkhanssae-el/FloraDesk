# 🌱 FloraDesk

FloraDesk est une application web de gestion d'inventaire destinée aux pépinières spécialisées dans la culture de plantes ornementales, aromatiques et fruitières.

L'application permet de digitaliser la gestion quotidienne des stocks, de suivre les indicateurs clés de l'inventaire et de consulter les conditions météorologiques afin de faciliter l'entretien des plantes.

## 🌐 Live Demo

[Visiter FloraDesk](https://floradesk-gamma.vercel.app/)

## 📸 Aperçu de l'application

### Tableau de bord

![Page tableau de bord](img/screenshots/dashboard.png)

### Inventaire des plantes

![Page inventaire des plantes](img/screenshots/inventory.png)

### Nouvelle plante

![Page ajouter une nouvelle plante](img/screenshots/add-plant.png)

## ✨ Fonctionnalités principales

### 1. Tableau de bord

- Affichage du nombre total de références en stock.
- Calcul de la quantité globale de plantes disponibles.
- Calcul de la valeur financière totale de l'inventaire en DH.
- Consultation de la météo selon la ville sélectionnée.
- Affichage de conseils d'entretien adaptés aux conditions météorologiques.

### 2. Inventaire des plantes

- Affichage des plantes sous forme de cartes.
- Consultation des informations de chaque plante.
- Recherche par nom commun ou nom scientifique.
- Filtrage des plantes par catégorie.
- Tri selon différents critères : nom, prix et quantité.
- Identification visuelle des plantes en stock critique (quantité inférieure ou égale à 5).
- Modification des informations des plantes existantes.
- Suppression des plantes avec confirmation préalable.
- Mise à jour dynamique de l'inventaire sans rechargement de la page.
- Validation des formulaires à l'aide d'expressions régulières (Regex).

### 3. Nouvelle plante

- Ajout de nouvelles plantes.
- Validation des formulaires à l'aide d'expressions régulières (Regex).

## 🛠️ Technologies utilisées

- **HTML5 :** Structure des pages web.
- **Tailwind CSS :** Mise en forme et responsive design.
- **JavaScript (Vanilla JS) :** Logique et manipulation du DOM.
- **JSON :** Chargement initial des données.
- **Open-Meteo API :** Récupération des données météorologiques.
- **Git & GitHub :** Versioning et gestion du projet.
- **Jira :** Organisation et suivi des tâches.

## 🚀 Installation et lancement

**1. Cloner le dépôt GitHub**

```bash
git clone https://github.com/alkhanssae-el/FloraDesk.git
```

**2. Accéder au dossier du projet**

```bash
cd FloraDesk
```

**3. Ouvrir le projet avec Visual Studio Code.**

**4. Lancer l'application**

Utiliser l'extension **Live Server** pour ouvrir le fichier `index.html` dans le navigateur.

> Remarque : Le chargement du fichier JSON local nécessite un serveur local tel que Live Server.

## 🌦️ API Météo

FloraDesk utilise l'API publique [Open-Meteo](https://open-meteo.com/) pour récupérer les conditions météorologiques actuelles d'une ville.

Les données sont récupérées avec `fetch()` et les fonctions `async/await`, sans nécessiter de clé API.

## 🎯 Objectifs pédagogiques

Ce projet a permis de mettre en pratique plusieurs notions du développement Front-End :

- Création d'interfaces web responsives.
- Manipulation du DOM avec JavaScript.
- Gestion des données sous forme de tableaux d'objets.
- Implémentation des opérations CRUD.
- Validation des formulaires avec Regex.
- Utilisation de `filter()` et `reduce()` pour les calculs.
- Consommation d'une API externe avec Fetch.
- Gestion de l'asynchronisme avec `async/await`.
- Utilisation de Git et GitHub pour le versioning.

---

**FloraDesk – Simplifiez la gestion de votre pépinière ! 🌿**