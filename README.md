# Récupérer le TP ticketing

## Prérequis
- WSL 2 avec Ubuntu
- VM Vagrant avec Homestead + MariaDB11
- npm v11+
- Node v20+
- Angular CLI v21+

## VM Homestead
Pour ce projet, nous allons devoir démarrer une **VM Homestead**. Pour ce faire, nous allons nous rendre dans le dossier **Homestead** grâce au Powershell, par exemple :
```bash
cd Desktop/dev/Homestead/
```
Une fois dans le dossier **Homestead**, On va executer la commande suivante :
```bash
vagrant up
```
Ou alors, Si l'on a modifié les vhosts :
```bash
vagrant up --provision
```

## Cloner le projet

Nous allons nous rendre dans le dossier de projet, par exemple :
```bash
cd wsldev/projects/
```
Puis on va cloner le projet grâce à Git en executant cette commande :
```bash
git clone git@github.com:Astrophaze/tp_ticketing.git
```

## Récupérer la BDD TP_ticketing

Une fois la VM lancée, nous allons accéder à la BDD grâce par exemple à **DBeaver**, dans le quel nous allons utiliser le dump de DB présent dans le dossier du projet afin de restaurer celle-ci (cherchez une options d'execution de script).

## Api ticketing.php

Nous allons déplacer le fichier **ticketing.php**, présent dans le dossier du projet, vers le dossier **dev/projects/exercice_api**.

## Rendre le projet utilisable

Il va nous falloir installer toutes les dépendances nécessaires au bon fonctionne de l'application.

 Pour ce faire nous allons nous déplacer dans le dossier du projet :
 ```bash
cd wsldev/projects/tp_ticketing/
```
Puis executer cette commande :
```bash
npm install
```

## Démarrer le projet
Afin de démarrer le projet pour le développement, nous allons executer la commande suivante qui nous ouvrira l'appli directement dans le navigateur :
```bash
ng serve --open
```
Si l'on veut démarrer le projet pour la prod, nous allons plutôt utiliser la commande suivante qui va build le projet. 
**ATTENTION** : Le projet ne buildera pas si des erreurs sont présentes dans le code de celui-ci, dans ce cas, veuillez débuguer et vous assurer qu'aucune erreur n'est présente avant de retenter un build.
```bash
ng build
```
