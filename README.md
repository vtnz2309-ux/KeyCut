# 🎬 KeyCut

🌐 **Try it online:** https://vtnz2309-ux.github.io/KeyCut/
🪟 **Windows app:** download the `.exe` from the [Releases](https://github.com/vtnz2309-ux/KeyCut/releases) page.

### 🇬🇧 English
Whether you're just starting out or already editing every day, KeyCut helps you work faster in Adobe Premiere Pro and Final Cut Pro. It brings together everything you usually have to search for online: more than 90 keyboard shortcuts you can search and save as favorites, step-by-step guides for everyday tasks (cutting, transitions, auto captions, slow motion, color correction, stabilization, keyframes, export), recommended export settings for YouTube, TikTok, Reels, Shorts and Instagram, and quick fixes for the most common problems such as lag, audio out of sync or offline media. A built-in quiz helps you learn the shortcuts by heart. It's free and open source, has nothing to install, and runs in your browser or as a Windows app.

### 🇫🇷 Français
Que tu débutes ou que tu montes déjà tous les jours, KeyCut t'aide à aller plus vite sur Adobe Premiere Pro et Final Cut Pro. Elle rassemble tout ce qu'on cherche habituellement sur Internet : plus de 90 raccourcis clavier que tu peux rechercher et garder en favoris, des guides pas à pas pour les tâches courantes (couper, transitions, sous-titres automatiques, ralenti, correction des couleurs, stabilisation, images clés, export), les réglages d'export conseillés pour YouTube, TikTok, Reels, Shorts et Instagram, et des solutions rapides aux problèmes les plus fréquents comme le lag, le son décalé ou un média hors ligne. Un quiz intégré t'aide à retenir les raccourcis. C'est gratuit, open source, sans rien à installer, et ça marche dans le navigateur ou comme application Windows.

## ✨ Fonctionnalités

- ⌨️ **Raccourcis clavier** : plus de 90 raccourcis classés par catégorie, avec recherche, filtre et favoris. Bascule Windows / Mac.
- 📘 **Guides pas à pas** : couper un rush, transitions, sous-titres automatiques, ralenti, couleurs, stabilisation, images clés, export. Chaque étape se coche et la progression est enregistrée.
- 📤 **Réglages d'export** : résolution, débit, codec et audio recommandés pour YouTube, TikTok/Reels/Shorts, Instagram ou une version haute qualité pour un client.
- 🛠️ **Dépannage** : solutions aux problèmes fréquents (lag, son décalé, média hors ligne, export flou…).
- 🎯 **Quiz** : pour apprendre les raccourcis en t'amusant.
- 🎨 Thème violet pour Premiere, bleu pour Final Cut. Fonctionne sur ordinateur et sur mobile.

Aucune installation, aucune dépendance : seulement du HTML, du CSS et du JavaScript.

## 🚀 Utilisation

**Sur Windows (.exe) :** télécharge `KeyCut-portable-1.0.0.exe` dans l'onglet **Releases** et double-clique dessus. Rien à installer.
Au premier lancement, Windows peut afficher « Windows a protégé votre ordinateur » (l'application n'est pas signée) : clique sur **Informations complémentaires → Exécuter quand même**.

**Dans le navigateur :** ouvre `index.html`.

**En ligne avec GitHub Pages :**
1. Crée un nouveau dépôt sur GitHub (par exemple `KeyCut`).
2. Envoie tous les fichiers du projet dans le dépôt (bouton *Add file → Upload files*, ou avec `git`).
3. Va dans **Settings → Pages**.
4. Dans *Source*, choisis **Deploy from a branch**, puis la branche `main` et le dossier `/ (root)`. Clique sur **Save**.
5. Au bout d'une ou deux minutes, ton site est en ligne à l'adresse `https://vtnz2309-ux.github.io/KeyCut/`.

Avec git :
```bash
git init
git add .
git commit -m "Première version de KeyCut"
git branch -M main
git remote add origin https://github.com/vtnz2309-ux/KeyCut.git
git push -u origin main
```

## 🪟 Construire le .exe

**Automatiquement avec GitHub :** onglet **Actions → Construire le .exe Windows → Run workflow**. À la fin, les fichiers `.exe` (version portable + installeur) sont à télécharger en bas de la page du workflow.
Si tu crées une version avec un tag (ex. `v1.0.0`), les `.exe` sont ajoutés tout seuls à la Release.

**Sur ton PC :** installe [Node.js](https://nodejs.org), puis dans le dossier du projet :
```bash
npm install
npm start          # lancer l'application
npm run build:win  # créer les .exe dans le dossier dist/
```

## 📁 Structure

```
keycut/
├── index.html      # La page
├── css/style.css   # Le design
├── js/data.js      # Toutes les données (raccourcis, guides, export, dépannage)
└── js/app.js       # La logique de l'application
```

## 🤝 Contribuer

Tout le contenu se trouve dans `js/data.js`. Pour ajouter un raccourci, copie une ligne existante et modifie-la :

```js
{ cat: "Montage", action: "Mon action", win: "Ctrl+X", mac: "Cmd+X" },
```

Tu as trouvé une erreur ou tu as une idée ? Ouvre une *issue* ou propose une *pull request*.

> Les raccourcis indiqués sont ceux par défaut. Ils peuvent varier selon la version du logiciel ou si tu les as personnalisés.

## 📄 Licence

MIT. Tu peux utiliser, modifier et partager ce projet librement.

*Premiere Pro est une marque d'Adobe et Final Cut Pro une marque d'Apple. Ce projet n'est affilié ni à l'un ni à l'autre.*
