# TP2 - Application Node.js Docker - Jeremy-James Noivo

## Description

Ce projet est une petite application Node.js créée pour le TP2.  
Elle affiche une page HTML simple et fonctionne dans un conteneur Docker.

## Technologies utilisées

- Node.js
- Docker
- Docker Hub

## Port utilisé

3000

## Construire l'image Docker

docker build -t tp2-node-docker-jeremy .

## Lancer le conteneur localement

docker run -p 3000:3000 tp2-node-docker-jeremy

Puis ouvrir dans le navigateur :

http://localhost:3000

## Image Docker Hub

jayjamesnoivo/tp2-node-docker-jeremy

## Télécharger et lancer depuis Docker Hub

docker pull jayjamesnoivo/tp2-node-docker-jeremy

docker run -p 3000:3000 jayjamesnoivo/tp2-node-docker-jeremy

## Auteur

Jeremy-James Noivo