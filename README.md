# 🚀 Universal Compressor

**Outil web professionnel de compression universelle pour CSS, JavaScript, HTML, JSON et texte.**

[![Demo](https://img.shields.io/badge/Demo-Live-blue?style=for-the-badge)](https://herimaandria.github.io/universal-compressor/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE.md)

![Universal Compressor Screenshot](screenshot.png)

## 📖 Description

Universal Compressor est un outil web gratuit permettant de compresser n'importe quel type de code ou texte avec l'algorithme LZ-String. Réduisez la taille de vos fichiers jusqu'à **80%** et intégrez-les facilement dans vos projets web.

### 🎯 Cas d'usage

- **Intégration inline** : Compressez CSS/JS pour les inclure directement dans votre HTML
- **Stockage optimisé** : Réduisez l'utilisation de localStorage/sessionStorage
- **Transfert de données** : Minimisez la bande passante pour APIs et services
- **Templates HTML** : Compressez et auto-décompressez des pages complètes
- **Configuration JSON** : Stockez efficacement de grosses configurations

## ✨ Fonctionnalités

### 🔧 Compression multi-formats
- ✅ **CSS** - Styles et feuilles de style
- ✅ **JavaScript** - Scripts et modules
- ✅ **HTML** - Pages et templates
- ✅ **JSON** - Données et configurations
- ✅ **Texte** - Markdown, XML, CSV, logs, etc.

### 📊 Statistiques détaillées
- Taille originale vs compressée
- Pourcentage de gain d'espace
- Ratio de compression
- Compteur de caractères en temps réel

### 🎁 Formats de sortie
1. **Code compressé** - Sauvegardez pour décompression ultérieure
2. **Code d'intégration HTML/JS** - Prêt à coller dans vos pages
3. **Fichier auto-décompressant** - HTML qui se décompresse au chargement
4. **Code de décompression JS** - Pour Node.js ou scripts

### 🎨 Interface moderne
- Thème sombre élégant (fond noir + bleu)
- Design responsive (mobile, tablette, desktop)
- Navigation par onglets intuitive
- Copier-coller en un clic
- Upload de fichiers avec détection automatique

## 🛠️ Technologies

| Technologie | Pourcentage | Utilisation |
|------------|-------------|-------------|
| **CSS** | 37.7% | Design moderne, BEM, thème sombre, responsive |
| **HTML** | 32.0% | Structure sémantique, accessibilité ARIA |
| **JavaScript** | 30.3% | Vanilla JS, LZ-String, gestion d'état |

### 📦 Dépendances externes
- [LZ-String](https://pieroxy.net/blog/pages/lz-string/index.html) v1.5.0 (compression/décompression)

## 🚀 Installation & Utilisation

### Option 1 : Utilisation en ligne
👉 **[Ouvrir l'application](https://herimaandria.github.io/universal-compressor/)**

### Option 2 : Installation locale

```bash
# Cloner le dépôt
git clone https://github.com/HeriMaAndria/universal-compressor.git

# Naviguer dans le dossier
cd universal-compressor

# Ouvrir index.html dans votre navigateur
# Aucune installation ni serveur nécessaire !
```

### Structure des fichiers
```
universal-compressor/
├── index.html      # Structure HTML
├── style.css       # Styles (BEM + thème sombre)
├── script.js       # Logique JavaScript
├── README.md       # Ce fichier
└── LICENSE.md      # Licence MIT
```

## 📚 Guide d'utilisation

### 1️⃣ Compresser du code

1. Sélectionnez le type de contenu (CSS, JS, HTML, JSON, Texte)
2. Collez votre code dans la zone de texte **OU** uploadez un fichier
3. Cliquez sur **📦 Compresser**
4. Consultez les statistiques de compression
5. Copiez le résultat souhaité (compressé, intégration, auto-extraction)

### 2️⃣ Décompresser du code

1. Collez le code compressé dans la zone de texte
2. Cliquez sur **📂 Décompresser**
3. Récupérez votre code original

### 3️⃣ Formater du code

- Pour **JSON** : formate automatiquement avec indentation
- Pour **CSS** : ajoute sauts de ligne et indentation

### 4️⃣ Intégrer dans HTML

Exemple d'intégration de CSS compressé :
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/lz-string/1.5.0/lz-string.min.js"></script>
<script>
  const compressed = "VOTRE_CODE_COMPRESSÉ_ICI";
  const code = LZString.decompressFromBase64(compressed);
  const style = document.createElement('style');
  style.textContent = code;
  document.head.appendChild(style);
</script>
```

## 🎯 Exemples concrets

### Exemple 1 : Compresser du CSS
```css
/* Avant compression (150 caractères) */
body {
  background: #0a0e1a;
  color: #f1f5f9;
  font-family: 'Segoe UI', sans-serif;
}

/* Après compression (~40 caractères) */
NwpwSQlgtgzgBACgGwKYGcBOBTAziAXAQwBsIBjAFzlLgAcBXAbWoEpqVuSByAccsA...
```

**Gain : ~73% d'espace économisé !**

### Exemple 2 : Fichier HTML auto-décompressant
```html
<!DOCTYPE html>
<html>
<head>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/lz-string/1.5.0/lz-string.min.js"></script>
</head>
<body>
    <script>
        const compressedHTML = "VOTRE_HTML_COMPRESSÉ";
        const html = LZString.decompressFromBase64(compressedHTML);
        document.open();
        document.write(html);
        document.close();
    </script>
</body>
</html>
```

## 🎨 Méthodologie BEM

Le projet utilise la méthodologie **BEM (Block Element Modifier)** pour une organisation CSS maintenable :

```css
/* Block */
.compressor { }

/* Elements */
.compressor__header { }
.compressor__title { }

/* Modifiers */
.tabs__item--active { }
.actions__btn--primary { }
```

## 🌟 Fonctionnalités avancées

### Upload de fichiers intelligent
- Détection automatique des fichiers compressés
- Proposition de décompression automatique
- Support : `.txt`, `.css`, `.js`, `.html`, `.json`

### Téléchargement
- **Code compressé** : fichier `.txt`
- **HTML auto-décompressant** : fichier `.html` prêt à l'emploi

### Statistiques en temps réel
- Compteur de caractères dynamique
- Calcul automatique du ratio de compression
- Affichage du pourcentage de gain d'espace

## 🔧 Configuration avancée

### Variables CSS personnalisables
```css
:root {
    --color-bg-primary: #0a0e1a;    /* Fond principal */
    --color-blue-500: #0ea5e9;      /* Couleur d'accentuation */
    --spacing-lg: 16px;              /* Espacement */
}
```

### Personnalisation du thème
Modifiez les variables dans `style.css` pour adapter les couleurs à votre charte graphique.

## 📊 Performances

- **Temps de compression** : < 100ms pour fichiers < 100KB
- **Ratio moyen** : 60-80% de réduction
- **Support navigateurs** : Chrome, Firefox, Safari, Edge (modernes)
- **Responsive** : Testé sur desktop, tablette, mobile

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :

1. 🍴 **Fork** le projet
2. 🌿 **Créer** une branche (`git checkout -b feature/amelioration`)
3. ✍️ **Commit** vos changements (`git commit -m 'Ajout fonctionnalité'`)
4. 📤 **Push** vers la branche (`git push origin feature/amelioration`)
5. 🎉 **Ouvrir** une Pull Request

### Idées d'améliorations
- [ ] Support de plus de formats (XML, YAML, etc.)
- [ ] Internationalisation (i18n)
- [ ] Mode clair/sombre commutable
- [ ] Historique des compressions (localStorage)
- [ ] Compression par lot de plusieurs fichiers
- [ ] API REST pour compression côté serveur

## 📝 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE.md](LICENSE.md) pour plus de détails.

**En résumé** : Vous êtes libre d'utiliser, modifier, distribuer ce code pour vos projets personnels ou commerciaux.

## 👨‍💻 Auteur

**ANDRIANARIMBOLA Herimampionona**

- 🌐 Portfolio : [heri-andria-portfolio.vercel.app](https://heri-andria-portfolio.vercel.app)
- 💼 GitHub : [@HeriMaAndria](https://github.com/HeriMaAndria)
- 📧 Email : [contact@portfolio.dev](mailto:contact@portfolio.dev)

## 🙏 Remerciements

- [LZ-String](https://github.com/pieroxy/lz-string) - Algorithme de compression JavaScript
- [GitHub Pages](https://pages.github.com/) - Hébergement gratuit
- Communauté open-source pour l'inspiration

## 📈 Statistiques du projet

![Languages](https://img.shields.io/github/languages/top/HeriMaAndria/universal-compressor?style=flat-square)
![Code Size](https://img.shields.io/github/languages/code-size/HeriMaAndria/universal-compressor?style=flat-square)
![Last Commit](https://img.shields.io/github/last-commit/HeriMaAndria/universal-compressor?style=flat-square)

---

<div align="center">

⭐ **Si ce projet vous est utile, n'oubliez pas de lui donner une étoile !** ⭐

Made with ❤️ by [HeriMaAndria](https://github.com/HeriMaAndria)

</div>
