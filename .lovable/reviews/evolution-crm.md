# Diagnostic d’évolution de Relancio — 21 décembre 2026

## Conclusion

Relancio peut évoluer sans reconstruction. Conserver le design, les pages existantes, la connexion, les prospects, les devis, les interactions et les fonctions IA. Aucune évolution fonctionnelle importante ni modification des données n’a été réalisée dans ce diagnostic.

## État constaté

| Besoin | Existant vérifié dans le code et la structure des données | Évolution nécessaire |
|---|---|---|
| Tableau de bord | Prospects, devis envoyés/acceptés, montants potentiels, conversion, graphique et relances | Nombre de clients et véritable activité récente ; ne pas confondre prospects récents avec interactions récentes |
| Prospects | Ajout, modification, suppression, coordonnées, entreprise, cinq statuts, notes et historique | Source du contact ; distinguer le statut commercial de la relation prospect/client |
| Clients | Le statut « Accepté » existe, mais aucun espace clients ou conversion dédiée | Conversion sans duplication du contact, conservation de l’historique et suivi des opportunités |
| Devis | Objet, montant saisi, date, statut et lien vers un prospect | Prestations, quantités, tarifs, total calculé côté serveur et export PDF |
| Relances | Une date par prospect, tri des dates, retard et liste ouverte par la cloche | Plusieurs relances par contact, état à faire/effectué, historique dédié et notifications conservées dans l’application |
| Équipes | Entreprises et appartenances existent | Invitations, équipes, rôles, attribution des prospects et performances ; aucune autorisation différenciée actuellement |
| IA | Brouillon modifiable avant envoi et classement avec justification, fonctions authentifiées | Tester réellement les deux fonctions ; l’échec du classement automatique est actuellement ignoré et doit devenir visible |
| Téléphone | Pages publiques et démo contrôlées à 414 × 896 | Tester les écrans privés et les nouveaux formulaires avec des données réelles |

## Architecture à conserver

L’application emploie React et TanStack Start, avec navigation par fichiers. Les pages privées chargent les données via des fonctions serveur authentifiées et TanStack Query. Lovable Cloud conserve les données dans cinq tables : entreprises, appartenances, prospects, devis et interactions. Les traductions françaises et anglaises sont centralisées. Les appels IA sont réalisés côté serveur par AI Gateway.

## Sécurité et points de vigilance

- RLS active sur les cinq tables. Les prospects et devis sont accessibles aux membres de leur entreprise. Les liens devis/interactions-prospect incluent l’entreprise : une référence entre entreprises est interdite par les contraintes.
- Les membres d’une même entreprise ont aujourd’hui les mêmes droits sur les prospects et devis. Cela ne suffit pas pour des agents limités à leurs contacts attribués.
- Les fonctions serveur vérifient l’identité. Les rôles et attributions devront être vérifiés à la fois dans ces fonctions et dans les règles d’accès aux données.
- La fonction de choix d’entreprise prend la première appartenance trouvée, sans choix explicite : à revoir avant de permettre plusieurs entreprises par compte.
- Le chargement actuel récupère toutes les lignes commerciales et les filtre dans le navigateur. Il s’arrête sur un lot de moins de 1 000 lignes. Prévoir recherche et pagination côté données, et totaux calculés sur l’ensemble des lignes autorisées, pour éviter lenteurs et résultats incomplets si la limite de réponse change.
- Les historiques ne doivent pas être effacés ni réinterprétés à partir d’une nouvelle règle client. Ne pas convertir automatiquement tous les contacts « Acceptés » sans validation.
- La suppression actuelle d’un prospect supprime ses devis et interactions liés. Pour l’évolution, privilégier l’archivage et ne pas lancer de nettoyage des données existantes.

## Contrôles réalisés et limites

- 9 tests existants réussis dans 2 fichiers : statuts, rappels, conversion des devis, validation, offres et route d’accueil.
- Accueil, démo et ajout depuis la démo vers la connexion contrôlés dans un navigateur à 1280 × 1800 et 414 × 896.
- Les six pages privées redirigent vers la connexion sans session, sur les deux formats.
- Aucune erreur JavaScript signalée lors de ces parcours. Pas de débordement de la démo sur ces formats.
- Lecture réelle de la structure, des contraintes, des fonctions et des politiques d’accès de Lovable Cloud.
- À l’instant du contrôle : 1 entreprise, 1 appartenance, 0 prospect, 0 devis, 0 interaction. Aucune donnée créée, modifiée ou supprimée.
- Les opérations avec compte connecté, l’isolation entre deux entreprises en usage réel, les e-mails de connexion/récupération et les générations IA ne sont pas validés par ces contrôles. Les tests existants ne les couvrent pas.

## Ordre recommandé, après validation

1. **Fiabilisation préalable** : parcours connectés de test, deux entreprises, contrôles IA et droits d’accès ; préparer les chargements paginés et les totaux fiables.
2. **Contacts et clients** : source, conversion explicite conservant le même contact et son historique, liste clients, opportunités et indicateurs du tableau de bord.
3. **Devis détaillés** : lignes de prestations, calculs validés côté serveur et PDF. Conserver les montants historiques ; ne pas inventer leurs prestations manquantes.
4. **Relances** : rappels multiples, historique et notifications dans l’application avec état lu/non lu. Ne pas présenter ces alertes comme des notifications reçues application fermée.
5. **Équipes** : invitations sécurisées et expirantes, rôles, attributions, équipes et performances. Tester accès refusés et accès autorisés pour chaque rôle.

Chaque étape ajoute seulement les données nécessaires, conserve les identifiants et les liens existants, garde le style actuel et s’accompagne de tests des règles et des parcours sur téléphone. L’achat d’abonnements, les paiements et les envois automatiques ne sont pas inclus.

## Validation demandée

Valider cet ordre permet de commencer par la fiabilisation, puis les contacts et clients. Aucun des nouveaux modules n’est annoncé comme opérationnel avant ses tests.