# Audit de Relancio — 4 décembre 2026

## Conclusion

La structure de Relancio est cohérente : les prospects et devis disposent de véritables opérations d’enregistrement, les pages privées demandent une connexion, les données sont séparées par entreprise et la démo est explicitement identifiée.

**Cela ne suffit pas à certifier le fonctionnement complet avec un compte connecté.** La création du compte de test a été autorisée dans la conversation, mais l’action de création a ensuite été refusée. Aucun compte ni aucune donnée commerciale n’a donc été créé, modifié ou supprimé pendant cet audit.

Le rapport précédent n’était pas récupérable avec la référence disponible ; les conclusions ci-dessous proviennent de nouveaux contrôles.

## Vérifications effectuées

| Domaine | Résultat | Limite |
|---|---|---|
| Pages privées | Les six pages commerciales redirigent vers la connexion sans session. Un appel direct à la fonction de chargement privé est également refusé. | Accès avec une session valide non essayé. |
| Connexion et inscription | Les écrans de connexion, inscription et récupération du mot de passe s’ouvrent correctement. | Création effective, confirmation par e-mail, connexion, déconnexion et renouvellement de session non essayés. |
| Données | Tables réelles présentes ; au moment du contrôle, 0 prospect, 0 devis et 0 interaction enregistrés. | L’absence de lignes ne prouve pas que l’enregistrement échoue. |
| Séparation des entreprises | Protection par appartenance à l’entreprise sur les cinq tables ; un devis et une interaction doivent référencer un prospect de la même entreprise. | Test entre deux entreprises distinctes encore nécessaire. |
| Accès public aux données | Les lectures sans connexion ne renvoient aucune ligne. | La base étant vide, ce contrôle ne remplace pas un essai avec des données de deux entreprises. |
| Historique | Déclencheurs présents pour consigner les créations/modifications de prospects et de devis ; ajout manuel de notes prévu. | Lecture après une véritable modification non essayée. |
| Démo | Données d’exemple séparées des données enregistrées ; indication visible ; bouton « Nouveau prospect » renvoie à la connexion sans prétendre enregistrer. | Seul le tableau de bord est proposé en démo. |
| Relances | Dates, tri et exclusion des prospects acceptés/refusés présents ; calcul des relances échues couvert par les tests existants. | Programmation et relecture avec un compte non essayées. |
| Mobile | Accueil, démo, connexion et abonnements vérifiés à 390 × 844 ; aucune largeur de page excessive ; images chargées ; menu mobile utilisable après son animation. | Formulaires et pages privées avec des données réelles non essayés. |
| Tests | 9 tests existants réussis, dans 2 fichiers. Aucune erreur JavaScript observée pendant la navigation publique. | Ces tests ne couvrent pas les opérations connectées. |
| Référencement | Chaque page de contenu possède un titre et une description propres ; `/accueil` redirige vers `/`. | Pas de vérification du classement réel sur Google. |

## Problèmes et corrections proposés, par priorité

### Priorité 1 — Valider les opérations réelles avant de déclarer le produit pleinement opérationnel

**1. Parcours connecté encore non vérifié.**

Il reste à essayer : création d’un prospect, modification, devis lié, changement de statut, note d’interaction, date de relance, suppression et relecture après actualisation. Il faut aussi vérifier les e-mails de confirmation/récupération et la déconnexion.

**Correction proposée :** utiliser un compte de test séparé et supprimer uniquement ses données d’essai ; ajouter ensuite un second compte pour confirmer l’isolation entre entreprises. La création du compte doit être autorisée dans la carte d’action, pas seulement dans le message.

**2. Aucune notification automatique par e-mail ou sur le téléphone.**

La cloche ouvre la liste des relances et son indicateur dépend du nombre de relances échues. Aucun mécanisme d’envoi d’e-mail, de notification du téléphone ou de traitement programmé n’a été trouvé. Ce n’est donc pas un rappel qui arrive lorsque l’application est fermée.

**Correction proposée :** nommer clairement cette fonction « Relances à consulter » ; si les alertes automatiques sont souhaitées, les construire et les tester séparément. Ne pas les présenter comme déjà opérationnelles.

### Priorité 2 — Fiabiliser les informations commerciales

**3. Les centimes ne sont pas affichés.**

Les devis acceptent des montants au centime, mais l’affichage monétaire arrondit à l’euro entier. Par exemple, 1 234,56 € apparaît comme 1 235 € alors que le montant enregistré peut conserver ses centimes.

**Correction proposée :** conserver les centimes dans les listes de devis et les totaux ; réserver un éventuel affichage abrégé aux graphiques.

**4. Le compteur « À relancer » porte la mention « Aujourd’hui », mais inclut aussi le retard.**

La démo affiche 2 relances : une en retard et une du jour. Le calcul est cohérent pour un total à traiter, mais la mention peut être comprise comme « 2 relances prévues aujourd’hui ».

**Correction proposée :** afficher « Aujourd’hui et en retard », ou séparer les deux nombres sans changer la structure du tableau de bord.

**5. L’historique des devis masque une partie de l’information.**

La base consigne le titre et le statut du devis ; l’écran n’affiche que la partie située avant le séparateur. Les modifications de prospect sont également consignées par une mention générale, sans détail des champs modifiés.

**Correction proposée :** afficher le statut du devis en langue choisie ; préciser les modifications importantes si un historique détaillé est attendu, en conservant les événements existants.

**6. Les brouillons IA peuvent utiliser des informations incomplètes sans le signaler.**

La fonction vérifie que le prospect est accessible, mais les erreurs de lecture de ses devis, notes d’interaction ou du nom de l’entreprise ne sont pas explicitement traitées. Une erreur de lecture peut être confondue avec une absence d’information. La génération réelle n’a pas été essayée.

**Correction proposée :** distinguer une liste vide d’une erreur de lecture, empêcher la génération sur des lectures échouées et vérifier un brouillon avec un prospect et un devis réels. Conserver la relecture avant envoi et l’absence d’envoi automatique.

### Priorité 3 — Éviter les commandes trompeuses et améliorer le confort

**7. « 6 derniers mois » ressemble à un menu, mais ne permet aucune sélection.**

Le graphique est réellement limité à six mois ; la flèche suggère à tort un choix de période.

**Correction proposée :** en faire une simple indication sans flèche, ou ajouter un véritable choix de période si nécessaire.

**8. La langue revient au français après actualisation.**

Le changement en anglais fonctionne pendant la visite, mais n’est pas conservé au rechargement. Certaines mentions secondaires restent aussi en français ou en anglais fixe, et les pages d’erreur générales sont en anglais.

**Correction proposée :** mémoriser la langue choisie et compléter les traductions, sans modifier le design.

**9. Le bouton « Copier » ne traite pas un refus de copie.**

La copie du brouillon appelle directement le presse-papiers. Si le navigateur refuse, aucun message de remplacement n’est prévu.

**Correction proposée :** afficher une explication et laisser le texte facilement sélectionnable. À vérifier sur iPhone avec un brouillon réel.

## Sécurité : interprétation des résultats

La protection par entreprise est active sur toutes les tables examinées. Les fonctions commerciales et IA demandent une identité validée côté serveur. Les liens entre devis/interactions et prospects incluent l’entreprise, ce qui empêche les références croisées entre entreprises.

Le contrôle actuel de la base signale deux avertissements génériques : les fonctions de création de l’espace et de vérification d’appartenance sont exécutables par les personnes connectées avec des droits élevés internes. Ici, c’est intentionnel : l’une utilise l’identité du demandeur pour créer son propre espace, l’autre répond seulement s’il appartient à l’espace demandé. Elles fixent leur périmètre de recherche. **Ne pas retirer ces droits automatiquement : cela casserait le fonctionnement prévu.**

Les résultats de sécurité enregistrés précédemment ne signalent pas de problème, mais certains datent du 2 décembre et ne sont pas à jour. Aucun audit de sécurité approfondi complet n’est disponible dans les résultats récupérés. Cet audit ne constitue donc pas une garantie d’absence de faille.

## Fonctions volontairement différées

- Abonnements, paiements, équipes et rapports Business : annoncés comme futurs, sans paiement simulé.
- Les limites de 50 et 300 prospects sont des définitions d’offres futures, pas des droits d’abonnement actuellement appliqués.
- Le brouillon IA ouvre la messagerie de l’utilisateur ; il n’envoie pas lui-même l’e-mail et ne prouve pas que celui-ci a été envoyé.

## Ordre recommandé pour la suite

1. Débloquer le compte de test et valider les enregistrements, sessions et séparations entre entreprises.
2. Corriger les montants, la mention des relances, l’historique et les lectures nécessaires à l’IA.
3. Clarifier les notifications et le choix de période ; conserver la langue et gérer les refus de copie.
4. Envisager les notifications automatiques seulement après validation des parcours essentiels.

**Aucune correction du site ni aucun changement de design n’a été appliqué dans cette phase : ce rapport présente les constats avant les corrections progressives.**