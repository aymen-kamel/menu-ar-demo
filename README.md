# Menu 3D en réalité augmentée

Menu web pour cafés et restaurants. Le client scanne le QR code de la table, choisit un plat, le voit en 3D et le pose sur sa table avec la caméra. Il n'a aucune application à installer.

- `index.html` : le menu client (`index.html?r=slug-du-restaurant`)
- `admin.html` : ajouter des restaurants et des plats, et télécharger le QR code
- `setup.sql` : tables et stockage Supabase
- `config.js` : clés Supabase (vides = mode démo)

## 1. Scanner un plat (iPhone 13)

1. Installez **KIRI Engine** (ou **Polycam**).
2. Posez le plat sur une table, dans un endroit très éclairé, sans soleil direct.
3. Choisissez le mode **Photo Scan** et prenez 50 à 80 photos en faisant 3 tours : bas, milieu, haut.
4. Recadrez pour ne garder que le plat et l'assiette.
5. Exportez en **GLB**, version légère (moins de 15 Mo).

Les plats mats (burger, gâteau, pâtisserie, plats tunisiens) donnent les meilleurs résultats. Le verre, les sauces brillantes et les boissons transparentes sont difficiles à scanner.

## 2. Configurer Supabase (une seule fois)

1. Créez un projet gratuit sur supabase.com.
2. **SQL Editor** : collez le contenu de `setup.sql`, puis cliquez sur **Run**.
3. **Authentication → Users → Add user** : créez votre compte admin (email + mot de passe).
4. **Authentication → Sign In / Providers** : désactivez « Allow new users to sign up ».
5. **Project Settings → API** : copiez *Project URL* et *anon public key* dans `config.js`.

## 3. Utiliser

1. Ouvrez `admin.html` et connectez-vous.
2. Créez le restaurant (nom + lien).
3. Ajoutez un plat avec le fichier GLB, puis indiquez sa vraie taille en cm.
4. Téléchargez le QR code et imprimez-le pour les tables.
