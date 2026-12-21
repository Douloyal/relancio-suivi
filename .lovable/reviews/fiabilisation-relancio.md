# Fiabilisation de Relancio — contrôles et corrections proposées

## Résultat du 21 décembre 2026

La première étape de vérification est terminée. Le design, les fonctions commerciales et les données existantes n’ont pas été modifiés. Six tests automatisés de contrôle d’identité ont été ajoutés ; ils utilisent des réponses fictives isolées, sans connexion à Lovable Cloud ni création d’un compte réel.

## Ce qui a été vérifié

- Votre session existante permet d’ouvrir les six pages privées : tableau de bord, prospects, devis, relances, statistiques et paramètres.
- Ces pages ont été contrôlées en lecture seule sur ordinateur (1280 × 1800) et téléphone (414 × 896).
- La session est conservée après rechargement du tableau de bord.
- Le formulaire « Nouveau prospect » s’ouvre et peut être annulé sans enregistrement.
- Le bouton « Nouveau devis » est désactivé en l’absence de prospect.
- Aucune erreur JavaScript n’a été relevée pendant ces parcours ; les cinq pages de listes/paramètres/statistiques ne débordent pas horizontalement sur les formats testés.
- Les quinze tests automatisés passent : les neuf tests antérieurs et six nouveaux tests de contrôle d’identité.
- Les nouveaux tests refusent l’absence de justificatif de connexion, le mauvais type de justificatif, un jeton mal formé, un jeton non validé et une identité absente. Ils vérifient aussi qu’une identité validée est transmise à l’opération privée.
- La vérification de compilation après ajout des tests ne signale pas d’erreur.
- Les décomptes avant et après contrôle sont identiques : une entreprise, une appartenance, zéro prospect, zéro devis et zéro interaction. Aucun formulaire n’a été enregistré, aucune donnée supprimée et aucun compte créé.

## Ce qui reste non vérifié

Les créations, modifications, suppressions, notes, classement IA enregistré et isolation réelle entre deux entreprises demandent des données d’essai et ne peuvent être validés dans cette phase strictement sans modification des données. La génération d’un brouillon réel reste également non vérifiée, aucun prospect n’étant présent. La connexion par mot de passe, les fournisseurs sociaux, les e-mails de confirmation/récupération et la déconnexion n’ont pas été exercés : restaurer une session existante ne valide pas ces parcours.

## Changements proposés avant application

### Premier lot recommandé : corrections ciblées, sans nouveau module

1. **Chargement complet des informations.** Le chargement s’arrête dès qu’un lot contient moins de 1 000 éléments. Si le service limite une réponse à moins de 1 000, des lignes pourraient être omises. Continuer après le nombre effectivement reçu jusqu’à une réponse vide, et conserver un échec visible si une lecture échoue. Appliquer la même règle aux prospects, devis et interactions ; couvrir le cas de lots raccourcis par des tests.
2. **Échec du classement IA visible.** L’ajout d’un prospect ignore actuellement une erreur du classement automatique. Signaler séparément « prospect enregistré, classement non effectué », sans prétendre que l’enregistrement a échoué. Conserver la possibilité de reclasser dans la fiche et le style existant des messages.
3. **Correctifs de sécurité des bibliothèques internes.** Le contrôle des dépendances signale deux bibliothèques indirectes vulnérables : `ws` 8.21.1 (épuisement mémoire, sévérité haute ; correctif annoncé à partir de 8.23.0) et `semver` 6.3.1 (traitement d’expressions coûteux, sévérité modérée ; correctif annoncé à partir de 6.3.2). Mettre à jour seulement les copies compatibles avec les versions déclarées, sans changer le design ou les fonctions commerciales ; relancer le contrôle, les tests et les parcours publics/privés. Le scan ne prouve pas qu’une attaque est possible dans Relancio. Ces correctifs n’ont pas encore été appliqués.

Ce lot change le code de chargement, les messages d’erreur et les bibliothèques internes. Il ne requiert aucune modification de la structure des données ni aucune mise à jour de lignes existantes. Les tests n’utiliseront pas de données commerciales réelles.

### À présenter séparément, hors du premier lot

- **Montée en charge :** recherches et pagination côté données, totaux calculés sur l’ensemble des lignes autorisées. Il s’agit d’un changement plus large que la correction ciblée du chargement.
- **Optimisation des règles d’accès :** le contrôle de Lovable Cloud signale trois évaluations répétées de l’identité dans les règles de l’entreprise. Optimisation possible sans changer les droits, mais elle touche les règles d’accès ; la proposer et la tester séparément avant application.
- **Tests réels d’écriture et de deux entreprises :** attendre une autorisation distincte pour des données de test ; ne pas modifier vos données réelles et ne pas créer de comptes dans la phase actuelle.
- **Clients, devis détaillés, rappels multiples et équipes :** ne pas les commencer avec ce premier lot de fiabilisation.

## Lecture des avertissements de sécurité

Les deux avertissements de fonctions exécutées avec des droits internes concernent la création de l’entreprise et la vérification de son appartenance. Leur code a été relu : identité obligatoire pour la création, périmètre de recherche fixé, contrôle d’appartenance à partir de l’identité du demandeur ; aucune exécution autorisée sans connexion. Ne pas supprimer automatiquement ces fonctions ou leurs droits : ils sont nécessaires au fonctionnement actuel.

Ces vérifications et les tests d’identité ne certifient pas l’isolation en usage réel ni l’absence de toute faille. Le scan de dépendances contient encore les problèmes cités ci-dessus.

## Validation demandée

Autoriser uniquement le premier lot permet de corriger les lectures potentiellement incomplètes, de rendre les échecs IA visibles et d’appliquer les correctifs ciblés de sécurité, sans nouveau module, sans changement de design et sans modification des données existantes.