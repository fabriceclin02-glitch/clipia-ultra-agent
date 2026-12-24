# Super Clipia Ultra Agent — PWA

Le panneau Super Clipia Ultra Agent en application web progressive (PWA), hébergée sur GitHub Pages : **28 agents, 83 outils**, et **ArtCraft complet** (62 modèles de création, 51 utilisables — catalogue repris de l'ancienne base Clipia X10, relevé du 23 novembre 2026).

## Open Source

Ce projet est **open source, licence MIT** (voir `LICENSE`). Les modèles et outils qu'il orchestre sont eux-mêmes open source ou libres (ArtCraft : MIT ou Apache 2.0, équipe storytold ; modèles GGUF Qwen2.5-Coder : Apache 2.0 ; llama.cpp : MIT ; Piper / Kokoro : open source).

## Installer (fonctionnement en local)

- **PWA, toutes plateformes** (Windows, Mac, Linux, Android, iPhone) : ouvrir la page GitHub Pages dans le navigateur → « Installer l'application » / « Ajouter à l'écran d'accueil ». Fonctionne ensuite hors-ligne.
- **Pack PWA (ZIP)** : `ultra-agent-pwa.zip` — tous les fichiers, à ouvrir en local.
- **Application de bureau** (Electron, Windows/Mac/Linux) : `ultra-agent-desktop.zip` — code source complet avec assistant d'installation (choix des modèles locaux GGUF 3B/7B, voix Piper/Kokoro/Chatterbox, connecteurs Groq/Grok à ta clé). Sous Windows, `build-windows.bat` produit l'installateur .exe.

## Connexions libres

L'onglet **Connexions** de la PWA permet d'enregistrer serveurs **MCP**, **modèles** et **extensions** (gardés sur l'appareil). L'application de bureau connecte nativement les modèles locaux GGUF via llama.cpp et les modèles cloud Groq / Grok xAI avec la clé de l'utilisateur.

## Contenu

- `index.html` — le panneau (Équipe, ArtCraft, Missions, Nouveaux avatars X10, Téléchargements, Connexions)
- `data.js` — les données vérifiées : 28 agents et leurs outils, catalogue ArtCraft des 62 modèles
- `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png` — l'installation PWA et le hors-ligne
