# Momo Crédit Cameroun — starter Vercel

Prototype Next.js responsive en 5 étapes : accueil → détails → récapitulatif → attente/approbation admin → informations de vérification sécurisée.

## Important
- Ce projet est une base technique de démonstration, pas un établissement de crédit ni une intégration de paiement opérationnelle.
- N'utilisez pas les marques/logos MTN ou Orange comme si le service était exploité ou approuvé par eux sans autorisation écrite.
- Ne demandez jamais les PIN Mobile Money, mots de passe ou codes OTP/SMS des clients. La vérification et les transactions doivent passer par les parcours marchands officiels des opérateurs.
- Les montants, frais, conditions, agréments et mentions commerciales doivent être vérifiés et validés avant publication.

## Installation
1. Créez un projet Supabase et exécutez `supabase-schema.sql` dans SQL Editor.
2. Copiez `.env.example` vers `.env.local` et renseignez les clés Supabase. `ADMIN_SECRET` doit être une longue valeur aléatoire et rester uniquement côté serveur.
3. `npm install`, puis `npm run dev`.
4. Testez les pages `/`, `/details`, `/summary`, `/approval`, `/verification`.
5. Ouvrez `/admin`, entrez la valeur `ADMIN_SECRET`, puis chargez les demandes en attente. Une approbation met à jour la page client.
6. Poussez le projet sur GitHub, importez-le dans Vercel et ajoutez les mêmes variables d'environnement dans Project Settings → Environment Variables.

## Avant mise en production
- Remplacer le contrôle administrateur par une authentification robuste (MFA, rôles, journal d'audit, limitation de débit) ; l'en-tête secret fourni sert uniquement à faciliter le prototype.
- Ajouter consentement, politique de confidentialité, durée de conservation, chiffrement/contrôles d'accès et procédure de traitement des demandes de données.
- Faire auditer les obligations réglementaires, le contrat de crédit, le TAEG/coût total, les frais et les procédures KYC par un conseil compétent.
- Intégrer MTN MoMo et Orange Money uniquement avec des identifiants marchands officiels, les API et webhooks documentés par les opérateurs. Ne jamais collecter les secrets du portefeuille.
