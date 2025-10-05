# Leyka.ai - Site Web Professionnel

Site web moderne et responsive pour Leyka.ai, une entreprise spécialisée en intelligence artificielle offrant des services de consulting, formation et développement de solutions IA.

## 🚀 Fonctionnalités

### Design & UX
- **Design moderne et professionnel** avec une palette de couleurs élégante
- **Responsive design** optimisé pour tous les appareils (desktop, tablette, mobile)
- **Animations fluides** et effets visuels attractifs
- **Navigation intuitive** avec menu mobile hamburger
- **Accessibilité** améliorée pour tous les utilisateurs

### Sections du Site

#### 🏠 Accueil (Hero Section)
- Titre accrocheur avec effet de gradient
- Description claire des services
- Boutons d'action (CTA)
- Statistiques animées (projets réalisés, satisfaction client, support)
- Animation de réseau de neurones en CSS pur

#### 🛠️ Services
- **Consulting IA** : Audit, stratégie et accompagnement personnalisé
- **Formation IA** : Programmes certifiants adaptés à tous les niveaux
- **Développement IA** : Solutions sur mesure (ML, DL, NLP, Computer Vision)
- Cartes interactives avec effets hover
- Badge "Populaire" sur le service formation

#### 🧠 Expertise
- Technologies maîtrisées (Python, TensorFlow, PyTorch, AWS, Docker, Kubernetes)
- Domaines d'expertise détaillés
- Stack technique avec logos animés
- Présentation des compétences clés

#### 🎓 Formation
- Trois niveaux de formation (Débutant, Intermédiaire, Avancé)
- Détails des programmes et durées
- Tarification transparente
- Système d'inscription intégré

#### 💼 Projets Réalisés
- Exemples concrets de réalisations
- Système de recommandation e-commerce
- Chatbot intelligent multilingue
- Solution de maintenance prédictive IoT
- Tags technologiques pour chaque projet

#### 💬 Témoignages
- Avis clients authentiques
- Profils des recommandateurs
- Design en cartes avec citations

#### 📞 Contact
- Formulaire de contact interactif avec validation
- Informations de contact complètes
- Design en deux colonnes (infos + formulaire)
- Notifications de succès/erreur

### 🎨 Fonctionnalités Techniques

#### Animations & Interactivité
- **Scroll animations** : Éléments qui apparaissent au scroll
- **Compteurs animés** : Statistiques qui s'incrémentent
- **Effet parallaxe** sur la section hero
- **Effet de frappe** sur le titre principal
- **Hover effects** sur les cartes et boutons
- **Animation de réseau neuronal** en CSS pur

#### Performance & Optimisation
- **Lazy loading** pour les images
- **Debouncing** des événements scroll
- **Barre de progression** du scroll
- Code JavaScript modulaire et optimisé
- CSS optimisé avec animations GPU

#### Responsive Design
- **Mobile-first** approach
- **Navigation hamburger** pour mobile
- **Grilles flexibles** qui s'adaptent
- **Typographie responsive**
- **Images adaptatives**

#### Accessibilité
- **Navigation au clavier** améliorée
- **Indicateurs de focus** visibles
- **Contraste** optimisé pour la lisibilité
- **Structure sémantique** HTML5
- **Alt text** pour toutes les images

## 🛠️ Technologies Utilisées

- **HTML5** : Structure sémantique moderne
- **CSS3** : Flexbox, Grid, animations, variables CSS
- **JavaScript ES6+** : Interactivité et animations
- **Font Awesome** : Icônes vectorielles
- **Google Fonts** : Typographie (Inter)
- **Intersection Observer API** : Animations au scroll
- **CSS Grid & Flexbox** : Layouts responsives

## 📁 Structure du Projet

```
/workspace/
├── index.html          # Page principale
├── styles.css          # Styles CSS complets
├── script.js           # JavaScript interactif
└── README.md          # Documentation
```

## 🚀 Installation et Utilisation

1. **Cloner ou télécharger** les fichiers du projet
2. **Ouvrir `index.html`** dans un navigateur web moderne
3. **Aucune dépendance** locale requise - tout fonctionne directement

### Développement Local

Pour un développement local avec rechargement automatique :

```bash
# Avec Python (simple serveur HTTP)
python -m http.server 8000

# Avec Node.js (si vous avez live-server installé)
npx live-server

# Avec PHP
php -S localhost:8000
```

Puis ouvrir `http://localhost:8000` dans votre navigateur.

## 🎨 Personnalisation

### Couleurs
Les couleurs principales sont définies dans le CSS et peuvent être facilement modifiées :

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --text-color: #333;
  --bg-color: #f8fafc;
}
```

### Contenu
- **Textes** : Modifiez directement dans `index.html`
- **Images** : Remplacez les URLs dans les sections correspondantes
- **Informations de contact** : Mettez à jour dans la section contact
- **Services et tarifs** : Personnalisez selon vos offres

### Animations
Les animations peuvent être désactivées ou modifiées dans `script.js` :

```javascript
// Désactiver les animations de scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};
```

## 📱 Compatibilité

- ✅ **Chrome** 60+
- ✅ **Firefox** 55+
- ✅ **Safari** 12+
- ✅ **Edge** 79+
- ✅ **Mobile Safari** iOS 12+
- ✅ **Chrome Mobile** Android 7+

## 🔧 Fonctionnalités Avancées

### Formulaire de Contact
- Validation côté client en temps réel
- Messages d'erreur contextuels
- Système de notifications
- Prêt pour intégration backend

### SEO Optimisé
- Meta tags appropriés
- Structure HTML sémantique
- URLs propres avec ancres
- Temps de chargement optimisé

### Analytics Ready
Le site est prêt pour l'intégration d'outils d'analytics :
- Google Analytics
- Facebook Pixel
- Hotjar
- Autres outils de tracking

## 🚀 Déploiement

### Hébergement Statique
Le site peut être déployé sur :
- **Netlify** (recommandé)
- **Vercel**
- **GitHub Pages**
- **Firebase Hosting**
- Tout serveur web classique

### Configuration Serveur
Pour un serveur Apache, ajoutez ce `.htaccess` :

```apache
# Compression GZIP
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# Cache Control
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
</IfModule>
```

## 📈 Améliorations Futures

### Fonctionnalités à Ajouter
- [ ] **Blog** intégré avec CMS
- [ ] **Système de réservation** pour les formations
- [ ] **Espace client** sécurisé
- [ ] **Chat en direct** avec IA
- [ ] **Calculateur de ROI** interactif
- [ ] **Études de cas** détaillées
- [ ] **Webinaires** et événements
- [ ] **Newsletter** avec automation

### Optimisations Techniques
- [ ] **Service Worker** pour le cache
- [ ] **PWA** (Progressive Web App)
- [ ] **AMP** pour les pages mobiles
- [ ] **WebP** pour les images
- [ ] **Critical CSS** inline
- [ ] **Préchargement** des ressources

## 🤝 Support et Maintenance

### Contact Technique
Pour toute question technique ou personnalisation :
- Email : dev@leyka.ai
- Support : Disponible 24/7

### Mises à Jour
- **Sécurité** : Mises à jour automatiques
- **Fonctionnalités** : Versions trimestrielles
- **Design** : Évolutions selon les tendances

---

**Leyka.ai** - Transformez votre entreprise avec l'Intelligence Artificielle 🚀

*Site web créé avec passion pour démontrer l'excellence technique et l'innovation dans le domaine de l'IA.*