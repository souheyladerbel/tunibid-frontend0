# Documentation de l'etat du projet TuniBid Front

## 1) Apercu general

Ce projet est une application front-end Angular (`@angular/core` v16) basee sur un theme e-commerce ("Electro").

Le projet est principalement un front de presentation avec :
- routage Angular operationnel ;
- pages UI (home, store, product, checkout, auth) ;
- scripts jQuery pour animer certains composants visuels.

Il ne contient pas, a ce stade, de couche metier connectee (pas d'API HTTP, pas de service de donnees, pas d'etat panier persistant).

## 2) Etat technique verifie

- Installation/lancement :
  - script de demarrage valide : `npm start` (`ng serve`)
  - script `dev` non defini
- Build :
  - `npm run build` : OK (compilation reussie)
  - avertissement: budget du bundle initial depasse (710 kB > 500 kB)

## 3) Fonctionnalites actuellement fonctionnelles

### Navigation et structure
- Navigation entre routes operationnelle :
  - `/`
  - `/store`
  - `/product`
  - `/checkout`
  - `/login`
  - `/register`
  - `/forgot-password`
  - `/access-denied`
  - route wildcard vers page 404
- Header/footer affiches correctement sur les pages.
- Styles et scripts front charges via `angular.json`.

### UI et interactions front
- Carrousels/animations du theme disponibles (Slick/jQuery) sur pages principales.
- Formulaires auth (login/register/forgot-password) avec validations locales de base :
  - champs requis ;
  - verification mot de passe/confirmation ;
  - longueur minimale mot de passe ;
  - message de confirmation visuel sur "mot de passe oublie".

## 4) Ce qui n'est pas fonctionnel (ou incomplet)

### Fonctionnel metier
- Pas d'authentification reelle (aucun appel API a la soumission login/register).
- Pas de persistance utilisateur/session (token, guard, roles).
- "Forgot password" non connecte a un backend (message local uniquement).
- Panier non reel :
  - compteur et produits du panier sont statiques ;
  - "add to cart" sans logique metier.
- Checkout non operationnel :
  - formulaire non lie a un modele Angular ;
  - pas de validation metier complete ;
  - pas d'envoi de commande.
- Pages "store" et "product" basees sur donnees statiques (pas de catalogues dynamiques, pas de filtres reels).

### Liens et UX
- Plusieurs liens sont en `href="#"` (placeholders), donc sans navigation utile.
- Certains contenus sont encore en anglais/texte template ("product name goes here", etc.).

### Qualite/maintenabilite
- Pas de services Angular (`HttpClient`) pour centraliser la logique metier.
- Fort couplage a jQuery/DOM imperative pour des interactions qui pourraient etre gerees en Angular.
- Budget de build depasse (impact potentiel performance au chargement).

## 5) Risques actuels

- Risque de confusion utilisateur: l'interface donne l'impression d'une boutique complete, mais les actions cles ne sont pas reliees a des traitements reels.
- Risque de dette technique: plus la logique jQuery augmente, plus la maintenance Angular devient difficile.
- Risque produit: impossible de valider un vrai parcours "inscription -> connexion -> panier -> commande".

## 6) Priorites recommandees (ordre propose)

1. Mettre en place la couche API Angular (`HttpClient`, environnements, gestion erreurs).
2. Implementer auth reelle (login/register/reset password + stockage token).
3. Creer un modele de donnees produit/panier et brancher store/product/checkout.
4. Remplacer progressivement les `href="#"` par des routes/actions reelles.
5. Ajouter guards de route (`AuthGuard`, role/permission) pour proteger les pages sensibles.
6. Optimiser le bundle (tree-shaking des scripts legacy, audit assets, lazy loading routes).

## 7) Conclusion

Le projet est actuellement un **MVP d'interface** bien avance visuellement, avec un routage et une experience front de base operationnels.

En revanche, les fonctionnalites coeur metier (authentification, panier reel, commande, donnees dynamiques) sont encore **non implementees** ou **simulees localement**.
