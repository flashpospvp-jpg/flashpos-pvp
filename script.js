// ============================================================
// 0. CONFIGURATION WEBHOOK DISCORD
// ============================================================
const WEBHOOK_URL = 'PLACE TON WEBHOOK ICI !!';

// ============================================================
// 1. BASE DE DONNÉES SHOP
// ============================================================
const SHOP_PRODUCTS = [

// PISTOL ---
{ id: "WEAPON_PISTOL", category: "pistol", title: "Pistolet", desc: "Pistolet standard fiable et polyvalent pour toutes les missions.", price: "9.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOL.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_COMBATPISTOL", category: "pistol", title: "Pistolet de Combat", desc: "Pistolet de combat amélioré pour les situations tactiques.", price: "11.99 €", image: "https://images.guardianauth.fr/WEAPON_COMBATPISTOL.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_APPISTOL", category: "pistol", title: "AP Pistol", desc: "Pistolet AP performant pour les missions d'élite.", price: "12.99 €", image: "https://images.guardianauth.fr/WEAPON_APPISTOL.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PISTOL50", category: "pistol", title: "Pistol .50", desc: "Pistolet calibre .50 pour une puissance maximale.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOL50.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_REVOLVER", category: "pistol", title: "Revolver", desc: "Revolver classique pour les tirs de précision.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_REVOLVER.png", badge: "Revolver", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNSPISTOL", category: "pistol", title: "SNS Pistol", desc: "Pistolet SNS compact pour la dissimulation.", price: "8.99 €", image: "https://images.guardianauth.fr/WEAPON_SNSPISTOL.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HEAVYPISTOL", category: "pistol", title: "Pistolet Lourd", desc: "Pistolet lourd pour les tirs puissants.", price: "13.99 €", image: "https://images.guardianauth.fr/WEAPON_HEAVYPISTOL.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_VINTAGEPISTOL", category: "pistol", title: "Pistolet Vintage", desc: "Pistolet vintage pour les collectionneurs.", price: "11.99 €", image: "https://images.guardianauth.fr/WEAPON_VINTAGEPISTOL.png", badge: "Pistolet Vintage", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GADGETPISTOL", category: "pistol", title: "Pistolet Cayo", desc: "Pistolet compact et discret pour les missions d'infiltration à Cayo Perico.", price: "12.99 €", image: "https://images.guardianauth.fr/WEAPON_GADGETPISTOL.png", badge: "Édition Cayo", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_NAVYREVOLVER", category: "pistol", title: "Navy Revolver", desc: "Revolver légendaire de la marine, précis et puissant.", price: "19.99 €", image: "https://images.guardianauth.fr/WEAPON_NAVYREVOLVER.png", badge: "Édition Classique", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_USW_CROSSFIREX", category: "pistol", title: "USW", desc: "Pistolet USW CrossfireX, alliant puissance et discrétion.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_USW_CROSSFIREX.png", badge: "Édition CrossfireX", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_USP_ANACONDA", category: "pistol", title: "USP ANACONDA", desc: "USP Anaconda, un pistolet d'élite pour les tireurs d'exception.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_USP_ANACONDA.png", badge: "Édition Anaconda", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SSP13_VIOLET", category: "pistol", title: "SSP13 VIOLET", desc: "SSP13 Violet, un pistolet élégant à la couleur pourpre.", price: "13.99 €", image: "https://images.guardianauth.fr/WEAPON_SSP13_VIOLET.png", badge: "Édition Violet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SIG_GOTHIC", category: "pistol", title: "SIG GOTHIC", desc: "SIG Gothic, un pistolet au design sombre et gothique.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_SIG_GOTHIC.png", badge: "Édition Gothique", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PX9_PINKKISS", category: "pistol", title: "PX9 PINKKISS", desc: "PX9 PinkKiss, un pistolet rose qui envoie un baiser mortel.", price: "12.99 €", image: "https://images.guardianauth.fr/WEAPON_PX9_PINKKISS.png", badge: "Édition Pink", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PPM_SNAKEBITE", category: "pistol", title: "PPM SNAKEBITE", desc: "PPM SnakeBite, un pistolet imprégné de venin.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_PPM_SNAKEBITE.png", badge: "Édition SnakeBite", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_P229_PINKSKY", category: "pistol", title: "P229 PINKSKY", desc: "P229 PinkSky, un pistolet aux reflets de ciel rose.", price: "13.99 €", image: "https://images.guardianauth.fr/WEAPON_P229_PINKSKY.png", badge: "Édition PinkSky", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_P12_SILENTSTRIKE", category: "pistol", title: "P12 SILENTSTRIKE", desc: "P12 SilentStrike, un pistolet discret pour les frappes silencieuses.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_P12_SILENTSTRIKE.png", badge: "Édition Silencieuse", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MP9_MEDUSA", category: "pistol", title: "MP9 MEDUSA", desc: "MP9 Medusa, un pistolet qui pétrifie les ennemis par sa précision.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_MP9_MEDUSA.png", badge: "Édition Medusa", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M9A4_KATANA", category: "pistol", title: "M9A4 KATANA", desc: "M9A4 Katana, un pistolet aussi tranchant que le sabre japonais.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_M9A4_KATANA.png", badge: "Édition Katana", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GOLDPULSE", category: "pistol", title: "GOLDPULSE", desc: "GoldPulse, un pistolet doré qui pulse de puissance.", price: "19.99 €", image: "https://images.guardianauth.fr/WEAPON_GOLDPULSE.png", badge: "Édition Or", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GOLD1911", category: "pistol", title: "GOLD1911", desc: "Gold1911, un classique revisité en édition dorée.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_GOLD1911.png", badge: "Édition Or", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GLOCK18C_MEDUSA", category: "pistol", title: "GLOCK18C MEDUSA", desc: "Glock18C Medusa, un pistolet qui pétrifie ses cibles.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_GLOCK18C_MEDUSA.png", badge: "Édition Medusa", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GK19_BLOODPRINT", category: "pistol", title: "GK19 BLOODPRINT", desc: "GK19 Bloodprint, un pistolet marqué du sang de ses ennemis.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_GK19_BLOODPRINT.png", badge: "Édition Bloodprint", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GK18C_DYNASTY_YELLOW", category: "pistol", title: "GK18C DYNASTY YELLOW", desc: "GK18C Dynasty Yellow, un pistolet royal aux couleurs de la dynastie jaune.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_GK18C_DYNASTY_YELLOW.png", badge: "Édition Dynasty", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GK18C_DYNASTY_RED", category: "pistol", title: "GK18C DYNASTY RED", desc: "GK18C Dynasty Red, un pistolet royal aux couleurs de la dynastie rouge.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_GK18C_DYNASTY_RED.png", badge: "Édition Dynasty", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GK18C_DYNASTY_PURPLE", category: "pistol", title: "GK18C DYNASTY PURPLE", desc: "GK18C Dynasty Purple, un pistolet royal aux couleurs de la dynastie pourpre.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_GK18C_DYNASTY_PURPLE.png", badge: "Édition Dynasty", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GK18C_DYNASTY_GREEN", category: "pistol", title: "GK18C DYNASTY GREEN", desc: "GK18C Dynasty Green, un pistolet royal aux couleurs de la dynastie verte.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_GK18C_DYNASTY_GREEN.png", badge: "Édition Dynasty", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GK18C_DYNASTY", category: "pistol", title: "GK18C DYNASTY", desc: "GK18C Dynasty, un pistolet royal digne d'une dynastie.", price: "17.99 €", image: "https://images.guardianauth.fr/WEAPON_GK18C_DYNASTY.png", badge: "Édition Dynasty", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GK18C_DEADLYCUDDLE", category: "pistol", title: "GK18C DEADLYCUDDLE", desc: "GK18C DeadlyCuddle, un pistolet qui enlace ses ennemis.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_GK18C_DEADLYCUDDLE.png", badge: "Édition DeadlyCuddle", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GK17_PHOENIX", category: "pistol", title: "GK17 PHOENIX", desc: "GK17 Phoenix, un pistolet qui renaît de ses cendres.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_GK17_PHOENIX.png", badge: "Édition Phoenix", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GK17_CAUTION", category: "pistol", title: "GK17 CAUTION", desc: "GK17 Caution, un pistolet à manier avec précaution.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_GK17_CAUTION.png", badge: "Édition Caution", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GK17_AUTUMN", category: "pistol", title: "GK17 AUTUMN", desc: "GK17 Autumn, un pistolet aux couleurs de l'automne.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_GK17_AUTUMN.png", badge: "Édition Automne", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_G19LEAF", category: "pistol", title: "G19LEAF", desc: "G19 Leaf, un pistolet aux motifs de feuilles.", price: "13.99 €", image: "https://images.guardianauth.fr/WEAPON_G19LEAF.png", badge: "Édition Nature", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_G17_BLACKOUT", category: "pistol", title: "G17 BLACKOUT", desc: "G17 Blackout, un pistolet pour les missions d'infiltration nocturne.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_G17_BLACKOUT.png", badge: "Édition Blackout", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_FNX45_ZEBRA", category: "pistol", title: "FNX45 ZEBRA", desc: "FNX45 Zebra, un pistolet au motif zèbre unique.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_FNX45_ZEBRA.png", badge: "Édition Zebra", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_FNX45_THUNDERBOLT", category: "pistol", title: "FNX45 THUNDERBOLT", desc: "FNX45 Thunderbolt, un pistolet qui frappe comme la foudre.", price: "17.99 €", image: "https://images.guardianauth.fr/WEAPON_FNX45_THUNDERBOLT.png", badge: "Édition Thunder", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_FNX45_SMILE", category: "pistol", title: "FNX45 SMILE", desc: "FNX45 Smile, un pistolet qui fait sourire ses ennemis... brièvement.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_FNX45_SMILE.png", badge: "Édition Smile", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_FNX45_FUNKYBITE", category: "pistol", title: "FNX45 FUNKYBITE", desc: "FNX45 FunkyBite, un pistolet au style funky et mortel.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_FNX45_FUNKYBITE.png", badge: "Édition Funky", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_FNX45_ABSTRACTLINE", category: "pistol", title: "FNX45 ABSTRACTLINE", desc: "FNX45 AbstractLine, un pistolet aux lignes abstraites.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_FNX45_ABSTRACTLINE.png", badge: "Édition Abstract", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_DEAGLE_CAUTION", category: "pistol", title: "DEAGLE CAUTION", desc: "Deagle Caution, un Desert Eagle à manipuler avec prudence.", price: "22.99 €", image: "https://images.guardianauth.fr/WEAPON_DEAGLE_CAUTION.png", badge: "Édition Caution", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_COLT_DEADLYCUDDLE", category: "pistol", title: "COLT DEADLYCUDDLE", desc: "Colt DeadlyCuddle, un pistolet qui enlace ses ennemis.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_COLT_DEADLYCUDDLE.png", badge: "Édition DeadlyCuddle", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CLOUD_PURPLE_VEL", category: "pistol", title: "CLOUD PURPLE VEL", desc: "Cloud Purple Vel, un pistolet aux reflets de nuage violet.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_CLOUD_PURPLE_VEL.png", badge: "Édition Cloud", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MIDNIGHT", category: "pistol", title: "MIDNIGHT", desc: "Midnight, un pistolet pour les missions nocturnes.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_MIDNIGHT.png", badge: "Édition Nocturne", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GLOCK19GEN4", category: "pistol", title: "Glock-19 Gen 4", desc: "Glock-19 Gen 4, un pistolet fiable et polyvalent.", price: "13.99 €", image: "https://images.guardianauth.fr/WEAPON_GLOCK19GEN4.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GLOCK20", category: "pistol", title: "Glock-20", desc: "Glock-20, un pistolet robuste pour les situations extrêmes.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_GLOCK20.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M1911", category: "pistol", title: "M1911", desc: "M1911, un classique américain indémodable.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_M1911.png", badge: "Pistolet Classique", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_FNX45", category: "pistol", title: "FN FNX45", desc: "FN FNX45, un pistolet tactique de haute précision.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_FNX45.png", badge: "Pistolet Tactique", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GLOCK22", category: "pistol", title: "Glock-22", desc: "Glock-22, un pistolet puissant pour les forces de l'ordre.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_GLOCK22.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GLOCK18C", category: "pistol", title: "Glock-18 Custom", desc: "Glock-18 Custom, un pistolet personnalisé pour le combat.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_GLOCK18C.png", badge: "Pistolet Custom", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_EASTERPISTOL", category: "pistol", title: "EASTERPISTOL", desc: "Pistolet de Pâques pour les célébrations.", price: "13.99 €", image: "https://images.guardianauth.fr/WEAPON_EASTERPISTOL.png", badge: "Easter 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_ICE", category: "pistol", title: "ICE", desc: "Arme de glace pour les temps froids.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_ICE.png", badge: "Édition Hivernale", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_WATERPISTOL", category: "pistol", title: "WATERPISTOL", desc: "Pistolet à eau compact pour les combats estivaux.", price: "1.99 €", image: "https://images.guardianauth.fr/WEAPON_WATERPISTOL.png", badge: "Arme Fun", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_G17CAMO", category: "pistol", title: "G17CAMO", desc: "G17 Camo, un pistolet au camouflage militaire.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_G17CAMO.png", badge: "Édition Camo", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_X17M", category: "pistol", title: "GLOCK-17", desc: "Glock-17, un pistolet fiable et polyvalent pour toutes les missions.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_X17M.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PISTOLPATRIOT", category: "pistol", title: "PISTOLPATRIOT", desc: "Pistolet patriotique aux couleurs américaines.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOLPATRIOT.png", badge: "Independence Day 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PISTOLXMAS", category: "pistol", title: "PISTOLXMAS", desc: "Pistolet de Noël pour les fêtes.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOLXMAS.png", badge: "Frostbite 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PVAL", category: "pistol", title: "PVAL", desc: "Pistolet de la Saint-Valentin.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_PVAL.png", badge: "San Valentin 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_ROSE", category: "pistol", title: "ROSE", desc: "Pistolet Rose pour la Saint-Valentin.", price: "13.99 €", image: "https://images.guardianauth.fr/WEAPON_ROSE.png", badge: "San Valentin 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PBLACKVAL", category: "pistol", title: "PBLACKVAL", desc: "Pistolet Black Valentine.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_PBLACKVAL.png", badge: "San Valentin 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PISTOLSER", category: "pistol", title: "PISTOLSER", desc: "Pistolet de la jungle pour les aventuriers.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOLSER.png", badge: "Jungle Pack 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PISTOLKRAKEN", category: "pistol", title: "PISTOLKRAKEN", desc: "Pistolet Kraken pour les profondeurs.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOLKRAKEN.png", badge: "Lost & Found 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PISTOLUSA", category: "pistol", title: "PISTOLUSA", desc: "Pistolet aux couleurs américaines pour le 4 juillet.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOLUSA.png", badge: "4th July 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PISTOLSHARK", category: "pistol", title: "PISTOLSHARK", desc: "Pistolet Shark pour les combats sous-marins.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOLSHARK.png", badge: "Sea Hunter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PISTOLOLD", category: "pistol", title: "PISTOLOLD", desc: "Pistolet d'époque pour les guerres anciennes.", price: "12.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOLOLD.png", badge: "Old War 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PISTOLHALL", category: "pistol", title: "PISTOLHALL", desc: "Pistolet d'Halloween pour les nuits terrifiantes.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOLHALL.png", badge: "Halloween 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PISTOLCANDY", category: "pistol", title: "PISTOLCANDY", desc: "Pistolet Bonbon pour les gourmands de Noël.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOLCANDY.png", badge: "Christmas 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_FNPISTOL", category: "pistol", title: "FNPISTOL", desc: "FN Pistolet pour les combats de Noël.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_FNPISTOL.png", badge: "Christmas 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PISTOLCUP", category: "pistol", title: "PISTOLCUP", desc: "Pistolet Tasse pour les fêtes.", price: "13.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOLCUP.png", badge: "Christmas Crazy 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PNY", category: "pistol", title: "PNY", desc: "Pistolet Nouvel An pour les célébrations chinoises.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_PNY.png", badge: "Chinese New Year 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PKISS", category: "pistol", title: "PKISS", desc: "Pistolet Bisou pour la Saint-Valentin.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_PKISS.png", badge: "Happy Valentine 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PXOXO", category: "pistol", title: "PXOXO", desc: "Pistolet XOXO pour la Saint-Valentin.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_PXOXO.png", badge: "Happy Valentine 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PCHOC", category: "pistol", title: "PCHOC", desc: "Pistolet Chocolat pour Pâques.", price: "13.99 €", image: "https://images.guardianauth.fr/WEAPON_PCHOC.png", badge: "Easter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PRABBIT", category: "pistol", title: "PRABBIT", desc: "Pistolet Lapin pour Pâques.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_PRABBIT.png", badge: "Easter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_DEASTER", category: "pistol", title: "DEASTER", desc: "Desert Eagle Pâques pour les célébrations.", price: "23.99 €", image: "https://images.guardianauth.fr/WEAPON_DEASTER.png", badge: "Easter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PISTOLJULY", category: "pistol", title: "PISTOLJULY", desc: "Pistolet Juillet pour les célébrations d'été.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOLJULY.png", badge: "Summer 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M19", category: "pistol", title: "M19", desc: "M19, un pistolet moderne et performant.", price: "13.99 €", image: "https://images.guardianauth.fr/WEAPON_M19.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_DESERTPURPLE", category: "pistol", title: "DESERTPURPLE", desc: "Desert Eagle Purple, un pistolet puissant aux reflets pourpres.", price: "22.99 €", image: "https://images.guardianauth.fr/WEAPON_DESERTPURPLE.png", badge: "Édition Purple", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_DESERTNIKE", category: "pistol", title: "DESERT NIKE", desc: "Desert Eagle Nike, une édition sportive du classique.", price: "23.99 €", image: "https://images.guardianauth.fr/WEAPON_DESERTNIKE.png", badge: "Édition Nike", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GLOCDKM", category: "pistol", title: "GLOCDKM", desc: "Glock DKM, un pistolet amélioré pour les combats.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_GLOCDKM.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_RAVENPISTOL", category: "pistol", title: "RAVENPISTOL", desc: "Pistolet Raven pour les missions discrètes.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_RAVENPISTOL.png", badge: "Édition Raven", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CAVEIRA", category: "pistol", title: "CAVEIRA", desc: "Caveira, un pistolet pour les chasseurs de crânes.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_CAVEIRA.png", badge: "Édition Caveira", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PISTOLPOOL", category: "pistol", title: "PISTOLPOOL", desc: "Pistolet Pool pour les combats aquatiques.", price: "13.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOLPOOL.png", badge: "Édition Pool", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_COMICDEAGLE", category: "pistol", title: "COMICDEAGLE", desc: "Comic Deagle, un Desert Eagle aux motifs de bande dessinée.", price: "22.99 €", image: "https://images.guardianauth.fr/WEAPON_COMICDEAGLE.png", badge: "Édition Comic", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PISTOLBEAST", category: "pistol", title: "PISTOLBEAST", desc: "Pistol Beast, un pistolet bête pour les combats.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOLBEAST.png", badge: "Édition Beast", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNSMA", category: "pistol", title: "SNSMA", desc: "SNS MA, un pistolet amélioré pour les combats.", price: "12.99 €", image: "https://images.guardianauth.fr/WEAPON_SNSMA.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MARKSMANPISTOL", category: "pistol", title: "Pistolet de Tireur", desc: "Pistolet de tireur pour les tirs de précision.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_MARKSMANPISTOL.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNSPISTOL_MK2", category: "pistol", title: "SNS Pistol MK2", desc: "SNS Pistol MK2, une version améliorée du classique.", price: "10.99 €", image: "https://images.guardianauth.fr/WEAPON_SNSPISTOL_MK2.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PISTOL_MK2", category: "pistol", title: "Pistolet MK2", desc: "Pistolet MK2, une version améliorée.", price: "12.99 €", image: "https://images.guardianauth.fr/WEAPON_PISTOL_MK2.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CASABLANCA", category: "pistol", title: "Casablanca", desc: "Casablanca, un pistolet pour les missions d'infiltration.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_CASABLANCA.png", badge: "Pistolet", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_DEAGLEDRAGON", category: "pistol", title: "DEAGLEDRAGON", desc: "Desert Eagle Dragon pour les combats ardents.", price: "24.99 €", image: "https://images.guardianauth.fr/WEAPON_DEAGLEDRAGON.png", badge: "Édition Dragon", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_REVODRAGON", category: "pistol", title: "REVODRAGON", desc: "Revolver Dragon pour les combats ardents.", price: "20.99 €", image: "https://images.guardianauth.fr/WEAPON_REVODRAGON.png", badge: "Édition Dragon", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_357", category: "pistol", title: ".357", desc: "Revolver .357, un classique puissant pour les tirs de précision.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_357.png", badge: "Revolver", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_REVOLVERULTRA", category: "pistol", title: "REVOLVERULTRA", desc: "Revolver Ultra, un revolver amélioré pour les combats.", price: "21.99 €", image: "https://images.guardianauth.fr/WEAPON_REVOLVERULTRA.png", badge: "Revolver", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_REVOLVER_MK2", category: "pistol", title: "Revolver MK2", desc: "Revolver MK2, une version améliorée du classique.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_REVOLVER_MK2.png", badge: "Revolver", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HEAVYREVOLVER_MK2", category: "pistol", title: "Heavy Revolver MK2", desc: "Heavy Revolver MK2, une version améliorée.", price: "22.99 €", image: "https://images.guardianauth.fr/WEAPON_HEAVYREVOLVER_MK2.png", badge: "Revolver", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_REVOLVERVAMP", category: "pistol", title: "REVOLVERVAMP", desc: "Revolver Vampire pour les nuits de pleine lune.", price: "20.99 €", image: "https://images.guardianauth.fr/WEAPON_REVOLVERVAMP.png", badge: "Édition Vampire", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_DOUBLEACTION", category: "pistol", title: "Double Action", desc: "Revolver double action pour les tirs rapides.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_DOUBLEACTION.png", badge: "Revolver", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },

// --- Corps-à-corps ---

{ id: "WEAPON_KNIFE", category: "Corps-à-corps", title: "Couteau", desc: "Couteau de combat polyvalent, parfait pour les missions d'infiltration.", price: "4.99 €", image: "https://images.guardianauth.fr/WEAPON_KNIFE.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_NIGHTSTICK", category: "Corps-à-corps", title: "Matraque", desc: "Matraque tactique pour le maintien de l'ordre et les combats rapprochés.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_NIGHTSTICK.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HAMMER", category: "Corps-à-corps", title: "Marteau", desc: "Marteau robuste pour les travaux de démolition et les combats improvisés.", price: "3.99 €", image: "https://images.guardianauth.fr/WEAPON_HAMMER.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BAT", category: "Corps-à-corps", title: "Batte de Baseball", desc: "Batte de baseball en aluminium, idéale pour frapper fort.", price: "4.99 €", image: "https://images.guardianauth.fr/WEAPON_BAT.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GOLFCLUB", category: "Corps-à-corps", title: "Club de Golf", desc: "Club de golf luxueux, parfait pour une partie relaxante ou un combat.", price: "6.99 €", image: "https://images.guardianauth.fr/WEAPON_GOLFCLUB.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CROWBAR", category: "Corps-à-corps", title: "Pied de Biche", desc: "Pied de biche robuste pour forcer les portes et les combats.", price: "7.99 €", image: "https://images.guardianauth.fr/WEAPON_CROWBAR.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_STONE_HATCHET", category: "Corps-à-corps", title: "Hache en Pierre", desc: "Hache préhistorique en pierre, redoutable et unique.", price: "8.99 €", image: "https://images.guardianauth.fr/WEAPON_STONE_HATCHET.png", badge: "Édition Préhistorique", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SCREWDRIVER", category: "Corps-à-corps", title: "SCREWDRIVER", desc: "Tournevis polyvalent, pratique pour les réparations et les combats.", price: "2.99 €", image: "https://images.guardianauth.fr/WEAPON_SCREWDRIVER.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_FLIPFLOP", category: "Corps-à-corps", title: "FLIPFLOP", desc: "Tongs de plage, l'arme de combat la plus inattendue.", price: "1.99 €", image: "https://images.guardianauth.fr/WEAPON_FLIPFLOP.png", badge: "Arme Improvisée", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HFCROWBAR", category: "Corps-à-corps", title: "HFCROWBAR", desc: "HFCrowbar, un pied de biche renforcé pour les opérations difficiles.", price: "8.99 €", image: "https://images.guardianauth.fr/WEAPON_HFCROWBAR.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KEYBOARD", category: "Corps-à-corps", title: "KEYBOARD", desc: "Clavier d'ordinateur, l'arme du cyber-guerrier.", price: "2.99 €", image: "https://images.guardianauth.fr/WEAPON_KEYBOARD.png", badge: "Arme Improvisée", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KARAMBIT", category: "Corps-à-corps", title: "Karambit", desc: "Karambit, un couteau de combat redoutable.", price: "9.99 €", image: "https://images.guardianauth.fr/WEAPON_KARAMBIT.png", badge: "Couteau de Combat", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SLEDGEHAMMER", category: "Corps-à-corps", title: "Sledge Hammer", desc: "Masse de forgeron, une arme lourde et dévastatrice.", price: "7.99 €", image: "https://images.guardianauth.fr/WEAPON_SLEDGEHAMMER.png", badge: "Arme Lourde", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SHIV", category: "Corps-à-corps", title: "Shiv", desc: "Couteau de prisonnier, simple mais efficace.", price: "4.99 €", image: "https://images.guardianauth.fr/WEAPON_SHIV.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_EASTERBAT", category: "Corps-à-corps", title: "EASTERBAT", desc: "Batte de Pâques pour les combats festifs.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_EASTERBAT.png", badge: "Easter 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PARASOL", category: "Corps-à-corps", title: "PARASOL", desc: "Parapluie, une arme de combat improvisée.", price: "2.99 €", image: "https://images.guardianauth.fr/WEAPON_PARASOL.png", badge: "Arme Improvisée", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_RAKE", category: "Corps-à-corps", title: "RAKE", desc: "Râteau, une arme de jardinage improvisée.", price: "2.99 €", image: "https://images.guardianauth.fr/WEAPON_RAKE.png", badge: "Arme Improvisée", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SHOVEL", category: "Corps-à-corps", title: "SHOVEL", desc: "Pelle, une arme de combat improvisée.", price: "3.99 €", image: "https://images.guardianauth.fr/WEAPON_SHOVEL.png", badge: "Arme Improvisée", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CAILLOU", category: "Corps-à-corps", title: "CAILLOU", desc: "Caillou, une arme primitive pour les combats improvisés.", price: "0.99 €", image: "https://images.guardianauth.fr/WEAPON_CAILLOU.png", badge: "Arme Primitive", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_COUTEAUOR", category: "Corps-à-corps", title: "COUTEAUOR", desc: "Couteau en or, un objet de collection et de combat.", price: "12.99 €", image: "https://images.guardianauth.fr/WEAPON_COUTEAUOR.png", badge: "Édition Or", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_LUCILEBAT", category: "Corps-à-corps", title: "LUCILBAT", desc: "Batte Lucille, un classique des Corps-à-corps improvisées.", price: "6.99 €", image: "https://images.guardianauth.fr/WEAPON_LUCILEBAT.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PELLE", category: "Corps-à-corps", title: "PELLE", desc: "Pelle pour les travaux et les combats improvisés.", price: "3.99 €", image: "https://images.guardianauth.fr/WEAPON_PELLE.png", badge: "Arme Improvisée", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_RAGNAR", category: "Corps-à-corps", title: "RAGNAR", desc: "Ragnar, une arme viking pour les guerriers modernes.", price: "28.99 €", image: "https://images.guardianauth.fr/WEAPON_RAGNAR.png", badge: "Édition Viking", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SAWKNIFE", category: "Corps-à-corps", title: "SAWKNIFE", desc: "Saw Knife, un couteau-scie pour les missions difficiles.", price: "6.99 €", image: "https://images.guardianauth.fr/WEAPON_SAWKNIFE.png", badge: "Couteau de Combat", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CANDYCROW", category: "Corps-à-corps", title: "CANDYCROW", desc: "Candy Crow, un fusil au design de corbeau en bonbon.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_CANDYCROW.png", badge: "Christmas 2022", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BATXMAS", category: "Corps-à-corps", title: "BATXMAS", desc: "Batte de Noël pour les combats festifs.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_BATXMAS.png", badge: "Christmas 2022", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNOWHAMMER", category: "Corps-à-corps", title: "SNOWHAMMER", desc: "Marteau de neige pour les combats hivernaux.", price: "6.99 €", image: "https://images.guardianauth.fr/WEAPON_SNOWHAMMER.png", badge: "Christmas 2022", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CARROTKNIFE", category: "Corps-à-corps", title: "CARROT KNIFE", desc: "Couteau carotte, une arme de Pâques originale.", price: "4.99 €", image: "https://images.guardianauth.fr/WEAPON_CARROTKNIFE.png", badge: "Easter 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BATAQ", category: "Corps-à-corps", title: "BATAQ4", desc: "BAT AQ, une batte pour les combats aquatiques.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_BATAQ.png", badge: "Summer Pack 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PATRIOTKNIFE", category: "Corps-à-corps", title: "PATRIOTKNIFE", desc: "Couteau patriotique aux couleurs américaines.", price: "6.99 €", image: "https://images.guardianauth.fr/WEAPON_PATRIOTKNIFE.png", badge: "Independence Day 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_TRIDENT", category: "Corps-à-corps", title: "TRIDENT", desc: "Trident, une arme de combat rapproché pour les océans.", price: "8.99 €", image: "https://images.guardianauth.fr/WEAPON_TRIDENT.png", badge: "Halloween 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SLICE", category: "Corps-à-corps", title: "SLICE", desc: "Slice, un couteau tranchant pour les combats.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_SLICE.png", badge: "Halloween 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_DEMHAMMER", category: "Corps-à-corps", title: "DEMHAMMER", desc: "Marteau démoniaque pour les combats infernaux.", price: "8.99 €", image: "https://images.guardianauth.fr/WEAPON_DEMHAMMER.png", badge: "Halloween 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_DEMKNIFE", category: "Corps-à-corps", title: "DEMKNIFE", desc: "Couteau démoniaque pour les combats infernaux.", price: "6.99 €", image: "https://images.guardianauth.fr/WEAPON_DEMKNIFE.png", badge: "Halloween 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HATMAS", category: "Corps-à-corps", title: "HATMAS", desc: "Chapeau de Noël, une arme festive improvisée.", price: "3.99 €", image: "https://images.guardianauth.fr/WEAPON_HATMAS.png", badge: "Christmas 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CANDYKNIFE", category: "Corps-à-corps", title: "CANDYKNIFE", desc: "Couteau bonbon pour les gourmands.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_CANDYKNIFE.png", badge: "Christmas 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_VALHAM", category: "Corps-à-corps", title: "VALHAM", desc: "Marteau de la Saint-Valentin.", price: "7.99 €", image: "https://images.guardianauth.fr/WEAPON_VALHAM.png", badge: "San Valentin 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CARROTSWORD", category: "Corps-à-corps", title: "CARROTSWORD", desc: "Épée Carotte pour Pâques.", price: "9.99 €", image: "https://images.guardianauth.fr/WEAPON_CARROTSWORD.png", badge: "Easter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CARROTHATCHET", category: "Corps-à-corps", title: "CARROTHATCHET", desc: "Hache Carotte pour Pâques.", price: "7.99 €", image: "https://images.guardianauth.fr/WEAPON_CARROTHATCHET.png", badge: "Easter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_REVOCARROT", category: "Corps-à-corps", title: "REVOCARROT", desc: "Revolver Carotte pour Pâques.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_REVOCARROT.png", badge: "Easter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_DOUBLECARROT", category: "Corps-à-corps", title: "DOUBLECARROT", desc: "Double Carotte pour Pâques.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_DOUBLECARROT.png", badge: "Easter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KNIFESER", category: "Corps-à-corps", title: "KNIFESER", desc: "Couteau de la jungle pour les survivants.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_KNIFESER.png", badge: "Jungle Pack 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SWORDKRAKEN", category: "Corps-à-corps", title: "SWORDKRAKEN", desc: "Épée Kraken pour les combats sous-marins.", price: "9.99 €", image: "https://images.guardianauth.fr/WEAPON_SWORDKRAKEN.png", badge: "Lost & Found 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KNIFETOY", category: "Corps-à-corps", title: "KNIFETOY", desc: "Couteau Jouet pour les combats simulés.", price: "4.99 €", image: "https://images.guardianauth.fr/WEAPON_KNIFETOY.png", badge: "Toy Pack 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KNIFEUSA", category: "Corps-à-corps", title: "KNIFEUSA", desc: "Couteau aux couleurs américaines pour le 4 juillet.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_KNIFEUSA.png", badge: "4th July 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HAMMERSHARK", category: "Corps-à-corps", title: "HAMMERSHARK", desc: "Marteau Shark pour les combats sous-marins.", price: "8.99 €", image: "https://images.guardianauth.fr/WEAPON_HAMMERSHARK.png", badge: "Sea Hunter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KNIFESHARK", category: "Corps-à-corps", title: "KNIFESHARK", desc: "Couteau Shark pour les combats sous-marins.", price: "6.99 €", image: "https://images.guardianauth.fr/WEAPON_KNIFESHARK.png", badge: "Sea Hunter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_WINTERKNIFE", category: "Corps-à-corps", title: "WINTERKNIFE", desc: "Couteau d'hiver pour les combats enneigés.", price: "6.99 €", image: "https://images.guardianauth.fr/WEAPON_WINTERKNIFE.png", badge: "Winter Hunter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KNIFEHALL", category: "Corps-à-corps", title: "KNIFEHALL", desc: "Couteau d'Halloween pour les nuits terrifiantes.", price: "6.99 €", image: "https://images.guardianauth.fr/WEAPON_KNIFEHALL.png", badge: "Halloween 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KNIFEPUMPKIN", category: "Corps-à-corps", title: "KNIFEPUMPKIN", desc: "Couteau Citrouille pour Halloween.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_KNIFEPUMPKIN.png", badge: "Halloween 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_ZOMBIEHAMMER", category: "Corps-à-corps", title: "ZOMBIEHAMMER", desc: "Marteau Zombie pour les invasions de morts-vivants.", price: "8.99 €", image: "https://images.guardianauth.fr/WEAPON_ZOMBIEHAMMER.png", badge: "Halloween 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AXEPAJ", category: "Corps-à-corps", title: "AXEPAJ", desc: "Hache Yule pour les fêtes d'hiver.", price: "7.99 €", image: "https://images.guardianauth.fr/WEAPON_AXEPAJ.png", badge: "Yule Winter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AXEGIFT", category: "Corps-à-corps", title: "AXEGIFT", desc: "Hache Cadeau pour Noël.", price: "8.99 €", image: "https://images.guardianauth.fr/WEAPON_AXEGIFT.png", badge: "Christmas 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HAMMERGIFT", category: "Corps-à-corps", title: "HAMMERGIFT", desc: "Marteau Cadeau pour Noël.", price: "7.99 €", image: "https://images.guardianauth.fr/WEAPON_HAMMERGIFT.png", badge: "Christmas 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HATFGIFT", category: "Corps-à-corps", title: "HATFGIFT", desc: "Chapeau Cadeau pour Noël.", price: "4.99 €", image: "https://images.guardianauth.fr/WEAPON_HATFGIFT.png", badge: "Christmas 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_TREE", category: "Corps-à-corps", title: "TREE", desc: "Arbre de Noël, une arme festive improvisée.", price: "4.99 €", image: "https://images.guardianauth.fr/WEAPON_TREE.png", badge: "Christmas Crazy 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HATNY", category: "Corps-à-corps", title: "HATNY", desc: "Chapeau Nouvel An pour les célébrations chinoises.", price: "4.99 €", image: "https://images.guardianauth.fr/WEAPON_HATNY.png", badge: "Chinese New Year 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BATCANDY", category: "Corps-à-corps", title: "BATCANDY", desc: "Batte Bonbon pour la Saint-Valentin.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_BATCANDY.png", badge: "Happy Valentine 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BATLOVE", category: "Corps-à-corps", title: "BATLOVE", desc: "Batte Amour pour la Saint-Valentin.", price: "6.99 €", image: "https://images.guardianauth.fr/WEAPON_BATLOVE.png", badge: "Happy Valentine 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HATLOVE", category: "Corps-à-corps", title: "HATLOVE", desc: "Chapeau Amour pour la Saint-Valentin.", price: "4.99 €", image: "https://images.guardianauth.fr/WEAPON_HATLOVE.png", badge: "Happy Valentine 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KNIFELOVE", category: "Corps-à-corps", title: "KNIFELOVE", desc: "Couteau Amour pour la Saint-Valentin.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_KNIFELOVE.png", badge: "Happy Valentine 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_EGG", category: "Corps-à-corps", title: "EGG", desc: "Œuf de Pâques pour les célébrations.", price: "2.99 €", image: "https://images.guardianauth.fr/WEAPON_EGG.png", badge: "Easter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_EGGHAMMER", category: "Corps-à-corps", title: "EGGHAMMER", desc: "Marteau Œuf pour Pâques.", price: "7.99 €", image: "https://images.guardianauth.fr/WEAPON_EGGHAMMER.png", badge: "Easter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MACHESTER", category: "Corps-à-corps", title: "MACHESTER", desc: "Machette Pâques pour les célébrations.", price: "8.99 €", image: "https://images.guardianauth.fr/WEAPON_MACHESTER.png", badge: "Easter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KNIFESUM", category: "Corps-à-corps", title: "KNIFESUM", desc: "Couteau d'été pour les combats estivaux.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_KNIFESUM.png", badge: "Summer 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BATJULY", category: "Corps-à-corps", title: "BATJULY", desc: "Batte Juillet pour les célébrations d'été.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_BATJULY.png", badge: "Summer 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MACHETTESHARK", category: "Corps-à-corps", title: "MACHETTESHARK", desc: "Machette Shark pour les chasseurs de requins.", price: "8.99 €", image: "https://images.guardianauth.fr/WEAPON_MACHETTESHARK.png", badge: "Sea Hunter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CHAINSAW", category: "Corps-à-corps", title: "CHAINSAW", desc: "Tronçonneuse, une arme de combat brutale.", price: "12.99 €", image: "https://images.guardianauth.fr/WEAPON_CHAINSAW.png", badge: "Arme Lourde", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SPECIALHAMMER", category: "Corps-à-corps", title: "SPECIALHAMMER", desc: "Marteau spécial pour les combats improvisés.", price: "8.99 €", image: "https://images.guardianauth.fr/WEAPON_SPECIALHAMMER.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PENIS", category: "Corps-à-corps", title: "PENIS", desc: "Objet contondant pour les combats humoristiques.", price: "1.99 €", image: "https://images.guardianauth.fr/WEAPON_PENIS.png", badge: "Arme Improvisée", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_VALKNIFE", category: "Corps-à-corps", title: "VALKNIFE", desc: "Couteau de la Saint-Valentin pour les amoureux combattants.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_VALKNIFE.png", badge: "San Valentin 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_WOLFKNIFE", category: "Corps-à-corps", title: "WOLFKNIFE", desc: "Couteau Wolf pour les chasseurs de loups.", price: "6.99 €", image: "https://images.guardianauth.fr/WEAPON_WOLFKNIFE.png", badge: "Édition Wolf", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_RAVENKNIFE", category: "Corps-à-corps", title: "RAVENKNIFE", desc: "Couteau Raven pour les ombres.", price: "6.99 €", image: "https://images.guardianauth.fr/WEAPON_RAVENKNIFE.png", badge: "Édition Raven", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SHARKNIFE", category: "Corps-à-corps", title: "SHARKNIFE", desc: "Shark Knife, un couteau pour les chasseurs de requins.", price: "6.99 €", image: "https://images.guardianauth.fr/WEAPON_SHARKNIFE.png", badge: "Édition Shark", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KNIFEMA", category: "Corps-à-corps", title: "KNIFEMA", desc: "Couteau MA pour les combats rapprochés.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_KNIFEMA.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_DAGGER", category: "Corps-à-corps", title: "Dague", desc: "Dague pour les combats rapprochés.", price: "4.99 €", image: "https://images.guardianauth.fr/WEAPON_DAGGER.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BOTTLE", category: "Corps-à-corps", title: "Bouteille", desc: "Bouteille pour les combats improvisés.", price: "1.99 €", image: "https://images.guardianauth.fr/WEAPON_BOTTLE.png", badge: "Arme Improvisée", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KNUCKLE", category: "Corps-à-corps", title: "Poing Américain", desc: "Poing américain pour les combats rapprochés.", price: "4.99 €", image: "https://images.guardianauth.fr/WEAPON_KNUCKLE.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HATCHET", category: "Corps-à-corps", title: "Hache", desc: "Hache pour les combats rapprochés.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_HATCHET.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MACHETE", category: "Corps-à-corps", title: "Machette", desc: "Machette pour les combats en jungle.", price: "6.99 €", image: "https://images.guardianauth.fr/WEAPON_MACHETE.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SWITCHBLADE", category: "Corps-à-corps", title: "Couteau à Lame", desc: "Couteau à lame pour les combats rapides.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_SWITCHBLADE.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BATTLEAXE", category: "Corps-à-corps", title: "Hache de Combat", desc: "Hache de combat pour les guerriers modernes.", price: "7.99 €", image: "https://images.guardianauth.fr/WEAPON_BATTLEAXE.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_POOLCUE", category: "Corps-à-corps", title: "Queue de Billard", desc: "Queue de billard pour les combats improvisés.", price: "3.99 €", image: "https://images.guardianauth.fr/WEAPON_POOLCUE.png", badge: "Arme Improvisée", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_WRENCH", category: "Corps-à-corps", title: "Clé Anglaise", desc: "Clé anglaise pour les combats improvisés.", price: "4.99 €", image: "https://images.guardianauth.fr/WEAPON_WRENCH.png", badge: "Arme Improvisée", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_FLASHLIGHT", category: "Corps-à-corps", title: "Lampe Torche", desc: "Lampe torche pour les missions nocturnes.", price: "3.99 €", image: "https://images.guardianauth.fr/WEAPON_FLASHLIGHT.png", badge: "Équipement", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BAYONET", category: "Corps-à-corps", title: "Bayonette", desc: "Bayonette pour les combats rapprochés.", price: "5.99 €", image: "https://images.guardianauth.fr/WEAPON_BAYONET.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KATANA", category: "Corps-à-corps", title: "Katana", desc: "Katana, un sabre japonais pour les combats de précision.", price: "12.99 €", image: "https://images.guardianauth.fr/WEAPON_KATANA.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_TRIDAGGERSILVER", category: "Corps-à-corps", title: "TriDagger Silver", desc: "TriDagger Silver, un poignard triple en argent.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_TRIDAGGERSILVER.png", badge: "Arme Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },

// Mitraillettes

{ id: "WEAPON_MICROSMG", category: "Mitraillettes", title: "Micro SMG", desc: "Micro pistolet-mitrailleur pour les combats rapprochés.", price: "12.99 €", image: "https://images.guardianauth.fr/WEAPON_MICROSMG.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SMG", category: "Mitraillettes", title: "SMG", desc: "Pistolet-mitrailleur standard pour les combats rapprochés.", price: "14.99 €", image: "https://images.guardianauth.fr/WEAPON_SMG.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_ASSAULTSMG", category: "Mitraillettes", title: "Assault SMG", desc: "Pistolet-mitrailleur d'assaut pour les combats intenses.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_ASSAULTSMG.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MINISMG", category: "Mitraillettes", title: "Mini SMG", desc: "Mini pistolet-mitrailleur pour les missions d'infiltration.", price: "11.99 €", image: "https://images.guardianauth.fr/WEAPON_MINISMG.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MACHINEPISTOL", category: "Mitraillettes", title: "Machine Pistol", desc: "Pistolet-mitrailleur automatique pour les combats.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_MACHINEPISTOL.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_COMBATPDW", category: "Mitraillettes", title: "Combat PDW", desc: "Arme de défense personnelle de combat.", price: "17.99 €", image: "https://images.guardianauth.fr/WEAPON_COMBATPDW.png", badge: "PDW", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BWSMG", category: "Mitraillettes", title: "BW SMG", desc: "BW SMG, un pistolet-mitrailleur compact et efficace.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_BWSMG.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MAC10_TACTICAL", category: "Mitraillettes", title: "MAC10 TACTICAL", desc: "MAC10 Tactical, un pistolet-mitrailleur compact et dévastateur.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_MAC10_TACTICAL.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MP5K_DEADLYCUDDLE", category: "Mitraillettes", title: "MP5K DEADLYCUDDLE", desc: "MP5K DeadlyCuddle, un pistolet-mitrailleur qui enlace ses ennemis.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_MP5K_DEADLYCUDDLE.png", badge: "Édition DeadlyCuddle", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MP7_GOTHIC", category: "Mitraillettes", title: "MP7 GOTHIC", desc: "MP7 Gothic, un pistolet-mitrailleur au design sombre et gothique.", price: "30.99 €", image: "https://images.guardianauth.fr/WEAPON_MP7_GOTHIC.png", badge: "Édition Gothique", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MP7_CAUTION", category: "Mitraillettes", title: "MP7 CAUTION", desc: "MP7 Caution, un pistolet-mitrailleur qui demande une attention particulière.", price: "30.99 €", image: "https://images.guardianauth.fr/WEAPON_MP7_CAUTION.png", badge: "Édition Caution", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MPX_TACTICAL", category: "Mitraillettes", title: "MPX TACTICAL", desc: "MPX Tactical, un pistolet-mitrailleur tactique modulaire et performant.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_MPX_TACTICAL.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MP9_MEDUSA", category: "Mitraillettes", title: "MP9 MEDUSA", desc: "MP9 Medusa, un pistolet-mitrailleur qui pétrifie les ennemis.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_MP9_MEDUSA.png", badge: "Édition Medusa", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PMX11_CROSSFIREX", category: "Mitraillettes", title: "PMX11 ROSSFIREX", desc: "PMX11 CrossfireX, un pistolet-mitrailleur léger et redoutable.", price: "31.99 €", image: "https://images.guardianauth.fr/WEAPON_PMX11_CROSSFIREX.png", badge: "Édition CrossfireX", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PMXFM", category: "Mitraillettes", title: "Beretta PMX", desc: "Beretta PMX, un pistolet-mitrailleur italien élégant.", price: "19.99 €", image: "https://images.guardianauth.fr/WEAPON_PMXFM.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_JVPC_TACTICAL", category: "Mitraillettes", title: "JVPC TACTICAL", desc: "JVPC Tactical, un pistolet-mitrailleur tactique polyvalent.", price: "33.99 €", image: "https://images.guardianauth.fr/WEAPON_JVPC_TACTICAL.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_JVPC_AUTUMN", category: "Mitraillettes", title: "JVPC AUTUMN", desc: "JVPC Autumn, un pistolet-mitrailleur aux couleurs de l'automne.", price: "33.99 €", image: "https://images.guardianauth.fr/WEAPON_JVPC_AUTUMN.png", badge: "Édition Automne", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BLACKSMG", category: "Mitraillettes", title: "BLACKSMG", desc: "Black SMG, un pistolet-mitrailleur entièrement noir.", price: "17.99 €", image: "https://images.guardianauth.fr/WEAPON_BLACKSMG.png", badge: "Édition Black", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_EASTERUZI", category: "Mitraillettes", title: "EASTERUZI", desc: "Uzi de Pâques pour les célébrations.", price: "17.99 €", image: "https://images.guardianauth.fr/WEAPON_EASTERUZI.png", badge: "Easter 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_WATERSMG", category: "Mitraillettes", title: "WATERSMG", desc: "Pistolet-mitrailleur à eau pour les combats estivaux.", price: "3.99 €", image: "https://images.guardianauth.fr/WEAPON_WATERSMG.png", badge: "Arme Fun", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HKUMP", category: "Mitraillettes", title: "MDS-9", desc: "MDS-9, un pistolet-mitrailleur polyvalent et moderne.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_HKUMP.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MP5XMAS", category: "Mitraillettes", title: "MP5XMAS", desc: "MP5 XMAS, un pistolet-mitrailleur de Noël.", price: "20.99 €", image: "https://images.guardianauth.fr/WEAPON_MP5XMAS.png", badge: "Christmas 2022", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SMGXMAS", category: "Mitraillettes", title: "SMGXMAS", desc: "Pistolet-mitrailleur de Noël pour les fêtes.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_SMGXMAS.png", badge: "Christmas 2022", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CARROTSMG", category: "Mitraillettes", title: "CARROTSMG", desc: "Pistolet-mitrailleur Carotte pour Pâques.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_CARROTSMG.png", badge: "Easter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SMGKRAKEN", category: "Mitraillettes", title: "SMGKRAKEN", desc: "Pistolet-mitrailleur Kraken pour les profondeurs.", price: "19.99 €", image: "https://images.guardianauth.fr/WEAPON_SMGKRAKEN.png", badge: "Lost & Found 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SMGTOY", category: "Mitraillettes", title: "SMGTOY", desc: "Pistolet-mitrailleur Jouet pour les combats simulés.", price: "11.99 €", image: "https://images.guardianauth.fr/WEAPON_SMGTOY.png", badge: "Toy Pack 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MP5USA", category: "Mitraillettes", title: "MP5USA", desc: "MP5 aux couleurs américaines pour le 4 juillet.", price: "20.99 €", image: "https://images.guardianauth.fr/WEAPON_MP5USA.png", badge: "4th July 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SMGOLD", category: "Mitraillettes", title: "SMGOLD", desc: "Pistolet-mitrailleur d'époque pour les guerres anciennes.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_SMGOLD.png", badge: "Old War 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SMGHALL", category: "Mitraillettes", title: "SMGHALL", desc: "Pistolet-mitrailleur d'Halloween pour les nuits terrifiantes.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_SMGHALL.png", badge: "Halloween 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SMGPAJ", category: "Mitraillettes", title: "SMGPAJ", desc: "Pistolet-mitrailleur Yule pour les fêtes d'hiver.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_SMGPAJ.png", badge: "Yule Winter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_VECTORXMAS", category: "Mitraillettes", title: "VECTORXMAS", desc: "Vector de Noël pour les fêtes.", price: "20.99 €", image: "https://images.guardianauth.fr/WEAPON_VECTORXMAS.png", badge: "Christmas 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SMGVALEN", category: "Mitraillettes", title: "SMGVALEN", desc: "Pistolet-mitrailleur Valentin pour les amoureux.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_SMGVALEN.png", badge: "Happy Valentine 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SMGEASTER", category: "Mitraillettes", title: "SMGEASTER", desc: "Pistolet-mitrailleur Pâques pour les célébrations.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_SMGEASTER.png", badge: "Easter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SMKSUM", category: "Mitraillettes", title: "SMKSUM", desc: "Pistolet-mitrailleur d'été pour les combats estivaux.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_SMKSUM.png", badge: "Summer 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_TEC9M", category: "Mitraillettes", title: "TEC9M", desc: "Tec-9 M, un pistolet-mitrailleur amélioré.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_TEC9M.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_TEC9MF", category: "Mitraillettes", title: "TEC9MF", desc: "Tec-9 MF, un pistolet-mitrailleur modifié.", price: "19.99 €", image: "https://images.guardianauth.fr/WEAPON_TEC9MF.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_TEC9MB", category: "Mitraillettes", title: "TEC9MB", desc: "Tec-9 MB, un pistolet-mitrailleur amélioré.", price: "19.99 €", image: "https://images.guardianauth.fr/WEAPON_TEC9MB.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CARROTTEC", category: "Mitraillettes", title: "CARROTTEC", desc: "Tec-9 Carotte pour Pâques.", price: "19.99 €", image: "https://images.guardianauth.fr/WEAPON_CARROTTEC.png", badge: "Easter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_TECKRAKEN", category: "Mitraillettes", title: "TECKRAKEN", desc: "Tec-9 Kraken pour les combats sous-marins.", price: "20.99 €", image: "https://images.guardianauth.fr/WEAPON_TECKRAKEN.png", badge: "Lost & Found 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_TECTOY", category: "Mitraillettes", title: "TECTOY", desc: "Tec-9 Jouet pour les combats simulés.", price: "12.99 €", image: "https://images.guardianauth.fr/WEAPON_TECTOY.png", badge: "Toy Pack 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_TECWINTER", category: "Mitraillettes", title: "TECWINTER", desc: "Tec-9 d'hiver pour les combats enneigés.", price: "19.99 €", image: "https://images.guardianauth.fr/WEAPON_TECWINTER.png", badge: "Winter Hunter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_UZILS", category: "Mitraillettes", title: "UZI", desc: "UZI, un pistolet-mitrailleur classique et redoutable.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_UZILS.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BIZON", category: "Mitraillettes", title: "BIZON", desc: "Bizon, un pistolet-mitrailleur à chargeur hélicoïdal.", price: "19.99 €", image: "https://images.guardianauth.fr/WEAPON_BIZON.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_P90FM", category: "Mitraillettes", title: "P90", desc: "P90, un pistolet-mitrailleur compact et performant.", price: "19.99 €", image: "https://images.guardianauth.fr/WEAPON_P90FM.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GUSENBERG", category: "Mitraillettes", title: "Gusenberg", desc: "Pistolet-mitrailleur Gusenberg pour les combats.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_GUSENBERG.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PPSH41", category: "Mitraillettes", title: "PPSH41", desc: "PPSh-41, un pistolet-mitrailleur soviétique légendaire.", price: "19.99 €", image: "https://images.guardianauth.fr/WEAPON_PPSH41.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SMG_MK2", category: "Mitraillettes", title: "SMG MK2", desc: "SMG MK2, une version améliorée du pistolet-mitrailleur.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_SMG_MK2.png", badge: "Pistolet-Mitrailleur", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_APC9K_ZEBRA", category: "Mitraillettes", title: "APC9K ZEBRA", desc: "APC9K Zebra, un pistolet-mitrailleur au motif zèbre unique.", price: "33.99 €", image: "https://images.guardianauth.fr/WEAPON_APC9K_ZEBRA.png", badge: "Édition Zebra", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_APC9K_THUNDERBOLT", category: "Mitraillettes", title: "APC9K THUNDERBOLT", desc: "APC9K Thunderbolt, un pistolet-mitrailleur qui frappe comme la foudre.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_APC9K_THUNDERBOLT.png", badge: "Édition Thunder", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_APC9K_SMILE", category: "Mitraillettes", title: "APC9K SMILE", desc: "APC9K Smile, un pistolet-mitrailleur qui fait sourire ses ennemis.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_APC9K_SMILE.png", badge: "Édition Smile", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_APC9K_FUNKYBITE", category: "Mitraillettes", title: "APC9K FUNKYBITE", desc: "APC9K FunkyBite, un pistolet-mitrailleur au style funky et mortel.", price: "33.99 €", image: "https://images.guardianauth.fr/WEAPON_APC9K_FUNKYBITE.png", badge: "Édition Funky", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_APC9K_ABSTRACTLINE", category: "Mitraillettes", title: "APC9K ABSTRACTLINE", desc: "APC9K AbstractLine, un pistolet-mitrailleur aux lignes abstraites.", price: "33.99 €", image: "https://images.guardianauth.fr/WEAPON_APC9K_ABSTRACTLINE.png", badge: "Édition Abstract", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },

// Mitrailleuses

{ id: "WEAPON_MG", category: "Mitrailleuses", title: "MG", desc: "Mitrailleuse légère polyvalente pour les combats de suppression.", price: "29.99 €", image: "https://images.guardianauth.fr/WEAPON_MG.png", badge: "Mitrailleuse", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_COMBATMG", category: "Mitrailleuses", title: "Combat MG", desc: "Mitrailleuse de combat lourde pour les affrontements intenses.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_COMBATMG.png", badge: "Mitrailleuse", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GUSENBERG", category: "Mitrailleuses", title: "Gusenberg", desc: "Mitrailleuse classique style prohibition pour les combats.", price: "28.99 €", image: "https://images.guardianauth.fr/WEAPON_GUSENBERG.png", badge: "Mitrailleuse", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_RPD15_REAPER", category: "Mitrailleuses", title: "RPD15 REAPER", desc: "RPD15 Reaper, une mitrailleuse légère pour faucher les ennemis.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_RPD15_REAPER.png", badge: "Édition Reaper", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MGXMAS", category: "Mitrailleuses", title: "MGXMAS", desc: "Mitrailleuse de Noël pour les fêtes.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_MGXMAS.png", badge: "Frostbite 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MGHALL", category: "Mitrailleuses", title: "MGHALL", desc: "Mitrailleuse d'Halloween pour les nuits terrifiantes.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_MGHALL.png", badge: "Halloween 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MNSANTAS", category: "Mitrailleuses", title: "MNSANTAS", desc: "Mitrailleuse du Père Noël pour les fêtes.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_MNSANTAS.png", badge: "Christmas Crazy 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MACHINESUM", category: "Mitrailleuses", title: "MACHINESUM", desc: "Mitrailleuse d'été pour les combats estivaux.", price: "33.99 €", image: "https://images.guardianauth.fr/WEAPON_MACHINESUM.png", badge: "Summer 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_COMBATMG_MK2", category: "Mitrailleuses", title: "Combat MG MK2", desc: "Mitrailleuse de combat MK2, une version améliorée.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_COMBATMG_MK2.png", badge: "Mitrailleuse", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },

// Fusils d'assaut

{ id: "WEAPON_ASSAULTRIFLE", category: "Fusilsdassaut", title: "Fusil d'Assaut", desc: "Fusil d'assaut standard pour les combats polyvalents.", price: "30.99 €", image: "https://images.guardianauth.fr/WEAPON_ASSAULTRIFLE.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CARBINERIFLE", category: "Fusilsdassaut", title: "Carabine", desc: "Carabine polyvalente pour les combats à moyenne portée.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_CARBINERIFLE.png", badge: "Carabine", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_ADVANCEDRIFLE", category: "Fusilsdassaut", title: "Fusil Avancé", desc: "Fusil avancé pour les combats tactiques.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_ADVANCEDRIFLE.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SPECIALCARBINE", category: "Fusilsdassaut", title: "Carabine Spéciale", desc: "Carabine spéciale pour les opérations d'élite.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_SPECIALCARBINE.png", badge: "Carabine", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BULLPUPRIFLE", category: "Fusilsdassaut", title: "Bullpup Rifle", desc: "Fusil bullpup pour une meilleure maniabilité.", price: "33.99 €", image: "https://images.guardianauth.fr/WEAPON_BULLPUPRIFLE.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_COMPACTRIFLE", category: "Fusilsdassaut", title: "Fusil Compact", desc: "Fusil compact pour les combats rapprochés.", price: "28.99 €", image: "https://images.guardianauth.fr/WEAPON_COMPACTRIFLE.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_ASSAULTRIFLE_MK2", category: "Fusilsdassaut", title: "Fusil d'Assaut MK2", desc: "Fusil d'assaut MK2, une version améliorée.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_ASSAULTRIFLE_MK2.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CARBINERIFLE_MK2", category: "Fusilsdassaut", title: "Carabine MK2", desc: "Carabine MK2, une version améliorée.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_CARBINERIFLE_MK2.png", badge: "Carabine", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SPECIALCARBINE_MK2", category: "Fusilsdassaut", title: "Carabine Spéciale MK2", desc: "Carabine spéciale MK2, une version améliorée.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_SPECIALCARBINE_MK2.png", badge: "Carabine", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BULLPUPRIFLE_MK2", category: "Fusilsdassaut", title: "Bullpup Rifle MK2", desc: "Bullpup Rifle MK2, une version améliorée.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_BULLPUPRIFLE_MK2.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MILITARYRIFLE", category: "Fusilsdassaut", title: "Military Rifle", desc: "Fusil militaire de haute précision, conçu pour les opérations spéciales.", price: "29.99 €", image: "https://images.guardianauth.fr/WEAPON_MILITARYRIFLE.png", badge: "Fusil Militaire", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_UMZ_ECLIPSE", category: "Fusilsdassaut", title: "UMZ ECLIPSE", desc: "Fusil d'assaut UMZ en édition Eclipse, élégant et mortel.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_UMZ_ECLIPSE.png", badge: "Édition Eclipse", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_XCR12_MAORI", category: "Fusilsdassaut", title: "XCR12", desc: "Fusil d'assaut XCR12 compact et puissant.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_XCR12_MAORI.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_X11_STARSHINE", category: "Fusilsdassaut", title: "X11", desc: "Fusil X11 au design stellaire, aussi brillant que dévastateur.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_X11_STARSHINE.png", badge: "Édition Starship", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_WOLFRIFLE", category: "Fusilsdassaut", title: "WOLFRILE", desc: "Fusil de précision Wolf, conçu pour les chasseurs d'élite.", price: "28.99 €", image: "https://images.guardianauth.fr/WEAPON_WOLFRIFLE.png", badge: "Fusil de Précision", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4_BLOODPRINT", category: "Fusilsdassaut", title: "M4_BLOODPRINT", desc: "M4 au motif Bloodprint, marque les ennemis avec style.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_M4_BLOODPRINT.png", badge: "Édition Bloodprint", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AK47_MEDUSA", category: "Fusilsdassaut", title: "AK47 MEDUSA", desc: "AK47 Medusa, un fusil qui pétrifie ses cibles.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_AK47_MEDUSA.png", badge: "Édition Medusa", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AK74", category: "Fusilsdassaut", title: "AK74", desc: "AK74, un classique du fusil d'assaut modernisé.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AK74.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKM_SPIDER", category: "Fusilsdassaut", title: "AKM SPIDER", desc: "AKM Spider, un fusil aux motifs d'araignée.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_AKM_SPIDER.png", badge: "Édition Spider", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKBONE", category: "Fusilsdassaut", title: "AKBONE", desc: "AK Bone, un fusil au design squelettique.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AKBONE.png", badge: "Édition Squelette", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BONEAK", category: "Fusilsdassaut", title: "BONEAK", desc: "Bone AK, un fusil au design squelettique.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_BONEAK.png", badge: "Édition Squelette", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GROZA", category: "Fusilsdassaut", title: "GROZA", desc: "Groza, un fusil d'assaut compact et puissant.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_GROZA.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AN94", category: "Fusilsdassaut", title: "AN94", desc: "AN94, un fusil d'assaut russe de haute précision.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_AN94.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_FAMAS", category: "Fusilsdassaut", title: "FAMAS", desc: "FAMAS, un fusil d'assaut français emblématique.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_FAMAS.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GALILAR", category: "Fusilsdassaut", title: "GALILAR", desc: "GalilAR, un fusil d'assaut israélien robuste et fiable.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_GALILAR.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MK47FM", category: "Fusilsdassaut", title: "Mk47 Mutant", desc: "Mk47 Mutant, un fusil hybride unique.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_MK47FM.png", badge: "Fusil Hybride", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BWAR", category: "Fusilsdassaut", title: "BW AR", desc: "BW AR, un fusil d'assaut polyvalent.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_BWAR.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AUG_ZEBRA", category: "Fusilsdassaut", title: "AUG ZEBRA", desc: "AUG Zebra, un fusil au motif zèbre unique.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AUG_ZEBRA.png", badge: "Édition Zebra", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AUG_THUNDERBOLT", category: "Fusilsdassaut", title: "AUG THUNDERBOLT", desc: "AUG Thunderbolt, un fusil qui frappe comme la foudre.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_AUG_THUNDERBOLT.png", badge: "Édition Thunder", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AUG_SMILE", category: "Fusilsdassaut", title: "AUG SMILE", desc: "AUG Smile, un fusil qui fait sourire ses ennemis.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_AUG_SMILE.png", badge: "Édition Smile", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AUG_MEDUSA", category: "Fusilsdassaut", title: "AUG MEDUSA", desc: "AUG Medusa, un fusil qui pétrifie ses cibles.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_AUG_MEDUSA.png", badge: "Édition Medusa", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AUG_FUNKYBITE", category: "Fusilsdassaut", title: "AUG FUNKYBITE", desc: "AUG FunkyBite, un fusil au style funky et mortel.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AUG_FUNKYBITE.png", badge: "Édition Funky", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AUG_DEADLYCUDDLE", category: "Fusilsdassaut", title: "AUG DEADLYCUDDLE", desc: "AUG DeadlyCuddle, un fusil qui enlace ses ennemis.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_AUG_DEADLYCUDDLE.png", badge: "Édition DeadlyCuddle", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AUG_ABSTRACTLINE", category: "Fusilsdassaut", title: "AUG ABSTRACTLINE", desc: "AUG AbstractLine, un fusil aux lignes abstraites.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AUG_ABSTRACTLINE.png", badge: "Édition Abstract", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AR15V2_CAUTION", category: "Fusilsdassaut", title: "AR15V2 CAUTION", desc: "AR15V2 Caution, un fusil à manipuler avec précaution.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_AR15V2_CAUTION.png", badge: "Édition Caution", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AR15_AUTUMN", category: "Fusilsdassaut", title: "AR15 AUTUMN", desc: "AR15 Autumn, un fusil aux couleurs de l'automne.", price: "31.99 €", image: "https://images.guardianauth.fr/WEAPON_AR15_AUTUMN.png", badge: "Édition Automne", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_ASH12_CROSSFIREX", category: "Fusilsdassaut", title: "ASH12 CROSSFIREX", desc: "ASH12 CrossfireX, un fusil pour les combats intenses.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_ASH12_CROSSFIREX.png", badge: "Édition CrossfireX", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SCAR17FM", category: "Fusilsdassaut", title: "SRX-H7", desc: "SRX-H7, un fusil d'assaut de nouvelle génération.", price: "40.99 €", image: "https://images.guardianauth.fr/WEAPON_SCAR17FM.png", badge: "Fusil d'Assaut Premium", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SCAR17", category: "Fusilsdassaut", title: "SCAR17", desc: "SCAR-17, un fusil d'assaut lourd pour les combats intenses.", price: "39.99 €", image: "https://images.guardianauth.fr/WEAPON_SCAR17.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SCARSC", category: "Fusilsdassaut", title: "SCARSC", desc: "SCAR SC, un fusil compact pour les missions spéciales.", price: "39.99 €", image: "https://images.guardianauth.fr/WEAPON_SCARSC.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SCARWHITE", category: "Fusilsdassaut", title: "SCARWHITE", desc: "SCAR White, un fusil blanc pour les opérations enneigées.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_SCARWHITE.png", badge: "Édition Blanche", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SCARWINTER", category: "Fusilsdassaut", title: "SCARWINTER", desc: "SCAR d'hiver pour les combats enneigés.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_SCARWINTER.png", badge: "Winter Hunter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SCARKRAKEN", category: "Fusilsdassaut", title: "SCARKRAKEN", desc: "Scar Kraken pour les combats sous-marins.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_SCARKRAKEN.png", badge: "Lost & Found 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SCARSUM", category: "Fusilsdassaut", title: "SCARSUM", desc: "SCAR d'été pour les combats estivaux.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_SCARSUM.png", badge: "Summer 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKS74U", category: "Fusilsdassaut", title: "Compaact Compact", desc: "AKS-74U Compact, un fusil compact et puissant.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_AKS74U.png", badge: "Fusil Compact", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_ASVAL", category: "Fusilsdassaut", title: "AS VAL", desc: "AS VAL, un fusil d'assaut silencieux pour les opérations d'infiltration.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_ASVAL.png", badge: "Fusil Silencieux", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_K2", category: "Fusilsdassaut", title: "K2", desc: "Fusil K2, un fusil d'assaut polyvalent et fiable.", price: "33.99 €", image: "https://images.guardianauth.fr/WEAPON_K2.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SIG550", category: "Fusilsdassaut", title: "SIG550", desc: "SIG 550, un fusil d'assaut suisse de précision.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_SIG550.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_G36G", category: "Fusilsdassaut", title: "G36G", desc: "G36G, un fusil d'assaut allemand de précision.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_G36G.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4A1_CHROMIUM", category: "Fusilsdassaut", title: "M4A1 CHROMIUM", desc: "M4A1 Chromium, un fusil au fini chromé élégant.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_M4A1_CHROMIUM.png", badge: "Édition Chromium", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_FM1_M4A1SMR", category: "Fusilsdassaut", title: "MVR-S4 SMR Bronze", desc: "MVR-S4 SMR Bronze, un fusil élégant en édition bronze.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_FM1_M4A1SMR.png", badge: "Édition Bronze", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_FM2_M4A1SMR", category: "Fusilsdassaut", title: "MVR-S4 SMR Black", desc: "MVR-S4 SMR Black, un fusil sobre et élégant en édition noire.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_FM2_M4A1SMR.png", badge: "Édition Black", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M6IC", category: "Fusilsdassaut", title: "LWRC M6IC", desc: "LWRC M6IC, un fusil d'assaut haute performance.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_M6IC.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MCX", category: "Fusilsdassaut", title: "MCX MODULAR", desc: "MCX Modular, un fusil modulaire pour toutes les situations.", price: "39.99 €", image: "https://images.guardianauth.fr/WEAPON_MCX.png", badge: "Fusil Modulaire", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_ASSAULTRIFLELS", category: "Fusilsdassaut", title: "ASSAULTRIFLE MODULAR", desc: "Fusil d'assaut modulaire pour les combats personnalisés.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_ASSAULTRIFLELS.png", badge: "Fusil Modulaire", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GRAU", category: "Fusilsdassaut", title: "GRAU", desc: "Grau, un fusil pour les combats en zone urbaine.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_GRAU.png", badge: "Fusil d'Assaut", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_DRAGON", category: "Fusilsdassaut", title: "DRAGON", desc: "Dragon, un fusil cracheur de feu.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_DRAGON.png", badge: "Édition Dragon", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_TEMPLE", category: "Fusilsdassaut", title: "TEMPLE", desc: "Temple, un fusil pour les gardiens de temples.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_TEMPLE.png", badge: "Édition Temple", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4TEMPLE", category: "Fusilsdassaut", title: "M4TEMPLE", desc: "M4 Temple, un fusil pour les gardiens de temples.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_M4TEMPLE.png", badge: "Édition Temple", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_ANCIENT", category: "Fusilsdassaut", title: "ANCIENT", desc: "Ancient, un fusil aux motifs antiques.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_ANCIENT.png", badge: "Édition Antique", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNAKE", category: "Fusilsdassaut", title: "SNAKE", desc: "Snake, un fusil imprégné de venin.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_SNAKE.png", badge: "Édition Snake", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNAKEU", category: "Fusilsdassaut", title: "SNAKEU", desc: "Snake U, un fusil imprégné de venin.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_SNAKEU.png", badge: "Édition Snake", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HELL", category: "Fusilsdassaut", title: "HELL", desc: "Hell, un fusil aux flammes de l'enfer.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_HELL.png", badge: "Édition Enfer", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_OBLIVION", category: "Fusilsdassaut", title: "OBLIVION", desc: "Oblivion, un fusil qui envoie ses ennemis dans l'oubli.", price: "39.99 €", image: "https://images.guardianauth.fr/WEAPON_OBLIVION.png", badge: "Édition Oubli", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_ALIEN", category: "Fusilsdassaut", title: "ALIEN", desc: "Alien, un fusil extraterrestre pour les combats intergalactiques.", price: "40.99 €", image: "https://images.guardianauth.fr/WEAPON_ALIEN.png", badge: "Édition Alien", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MIDGARD", category: "Fusilsdassaut", title: "MIDGARD", desc: "Midgard, un fusil légendaire des terres nordiques.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_MIDGARD.png", badge: "Édition Nordique", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PREDATOR", category: "Fusilsdassaut", title: "PREDATOR", desc: "Predator, un fusil pour les chasseurs d'élite.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_PREDATOR.png", badge: "Édition Predator", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KINETIC", category: "Fusilsdassaut", title: "KINETIC", desc: "Kinetic, un fusil à l'énergie cinétique dévastatrice.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_KINETIC.png", badge: "Édition Cinétique", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BLASTAK", category: "Fusilsdassaut", title: "BLASTAK", desc: "Blast AK, un fusil aux explosions dévastatrices.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_BLASTAK.png", badge: "Édition Blast", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BLASTM4", category: "Fusilsdassaut", title: "BLASTM4", desc: "Blast M4, un fusil aux explosions dévastatrices.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_BLASTM4.png", badge: "Édition Blast", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SPIDERAK", category: "Fusilsdassaut", title: "SPIDERAK", desc: "Spider AK, un fusil aux motifs d'araignée.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_SPIDERAK.png", badge: "Édition Spider", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GUARD", category: "Fusilsdassaut", title: "AK_GUARD", desc: "AK Guard pour les missions de sécurité.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_GUARD.png", badge: "Édition Garde", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKORUS", category: "Fusilsdassaut", title: "AKORUS", desc: "AK Orus, un fusil doré pour les combats prestigieux.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_AKORUS.png", badge: "Édition Or", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_REDL", category: "Fusilsdassaut", title: "AK-REDL", desc: "AK Redline, un fusil au design rouge et agressif.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_REDL.png", badge: "Édition Redline", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_GOLDM", category: "Fusilsdassaut", title: "GOLDM", desc: "M4 Gold pour les collectionneurs prestigieux.", price: "39.99 €", image: "https://images.guardianauth.fr/WEAPON_GOLDM.png", badge: "Édition Or", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4BEAST", category: "Fusilsdassaut", title: "M4BEAST", desc: "M4 Beast, un fusil bête pour les combats intenses.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_M4BEAST.png", badge: "Édition Beast", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4GOLDBEAST", category: "Fusilsdassaut", title: "M4GOLDBEAST", desc: "M4 Gold Beast, un fusil doré pour les combats prestigieux.", price: "40.99 €", image: "https://images.guardianauth.fr/WEAPON_M4GOLDBEAST.png", badge: "Édition Gold Beast", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MILITARM4", category: "Fusilsdassaut", title: "MILITARM4", desc: "M4 militaire pour les opérations spéciales.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_MILITARM4.png", badge: "Fusil Militaire", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4COMIC", category: "Fusilsdassaut", title: "M4COMIC", desc: "M4 Comic, un fusil aux motifs de bande dessinée.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_M4COMIC.png", badge: "Édition Comic", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_COMICAK", category: "Fusilsdassaut", title: "COMICAK", desc: "Comic AK, un fusil aux motifs de bande dessinée.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_COMICAK.png", badge: "Édition Comic", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4DANGER", category: "Fusilsdassaut", title: "M4DANGER", desc: "M4 Danger, un fusil pour les missions risquées.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_M4DANGER.png", badge: "Édition Danger", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4_T_NEON", category: "Fusilsdassaut", title: "M4NEON", desc: "M4 Neon, un fusil lumineux pour les nuits urbaines.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_M4_T_NEON.png", badge: "Édition Neon", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MK47BANSHEE", category: "Fusilsdassaut", title: "MK47BANSHEE", desc: "MK47 Banshee, un fusil qui hurle dans la nuit.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_MK47BANSHEE.png", badge: "Édition Banshee", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MK47BANSHEE2", category: "Fusilsdassaut", title: "MK47BANSHEE2", desc: "MK47 Banshee 2, une version améliorée du hurleur.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_MK47BANSHEE2.png", badge: "Édition Banshee", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKCRAZYBUNNY", category: "Fusilsdassaut", title: "AK CRAZY", desc: "AK Crazy Bunny, un fusil fou avec un design de lapin.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_AKCRAZYBUNNY.png", badge: "Édition Bunny", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKCRAZY", category: "Fusilsdassaut", title: "AKCRAZY", desc: "AK Crazy pour Pâques.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_AKCRAZY.png", badge: "Easter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKCRAZYLOVE", category: "Fusilsdassaut", title: "AKCRAZYLOVE", desc: "AK Crazy Love pour la Saint-Valentin.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_AKCRAZYLOVE.png", badge: "Happy Valentine 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKCUPID", category: "Fusilsdassaut", title: "AKCUPID", desc: "AK Cupidon pour la Saint-Valentin.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AKCUPID.png", badge: "San Valentin 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKLOVER", category: "Fusilsdassaut", title: "AKLOVER", desc: "AK Amoureux pour la Saint-Valentin.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_AKLOVER.png", badge: "San Valentin 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4LOVER", category: "Fusilsdassaut", title: "M4LOVER", desc: "M4 Amoureux pour la Saint-Valentin.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_M4LOVER.png", badge: "San Valentin 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKLOVENOTE", category: "Fusilsdassaut", title: "AKLOVENOTE", desc: "AK Note d'amour pour la Saint-Valentin.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_AKLOVENOTE.png", badge: "San Valentin 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKBADBOY", category: "Fusilsdassaut", title: "AKBADBOY", desc: "AK Bad Boy pour la Saint-Valentin.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AKBADBOY.png", badge: "San Valentin 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKBOMBON", category: "Fusilsdassaut", title: "AKBOMBON", desc: "AK Bonbon pour les gourmands de la Saint-Valentin.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_AKBOMBON.png", badge: "San Valentin 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKISSER", category: "Fusilsdassaut", title: "AKISSER", desc: "AK Kisser pour la Saint-Valentin.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AKISSER.png", badge: "Happy Valentine 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKSAN", category: "Fusilsdassaut", title: "AKSAN", desc: "AK Saint Valentin pour les amoureux.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_AKSAN.png", badge: "Happy Valentine 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4SAN", category: "Fusilsdassaut", title: "M4SAN", desc: "M4 Saint Valentin pour les amoureux.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_M4SAN.png", badge: "Happy Valentine 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKEGG", category: "Fusilsdassaut", title: "AKEGG", desc: "AK Œuf pour Pâques.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AKEGG.png", badge: "Easter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKORANGE", category: "Fusilsdassaut", title: "AKORANGE", desc: "AK Orange pour Pâques.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_AKORANGE.png", badge: "Easter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4CON", category: "Fusilsdassaut", title: "M4CON", desc: "M4 Conejo pour Pâques.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_M4CON.png", badge: "Easter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4EAST", category: "Fusilsdassaut", title: "M4EAST", desc: "M4 Pâques pour les célébrations.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_M4EAST.png", badge: "Easter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4CARROT", category: "Fusilsdassaut", title: "M4 CARROT", desc: "M4 Carotte pour Pâques.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_M4CARROT.png", badge: "Easter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKCARROT", category: "Fusilsdassaut", title: "AK CARROT", desc: "AK Carotte pour Pâques.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AKCARROT.png", badge: "Easter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4GINGER", category: "Fusilsdassaut", title: "M4GINGER", desc: "M4 Ginger, un fusil pain d'épices pour les fêtes.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_M4GINGER.png", badge: "Christmas 2022", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CANDYAK", category: "Fusilsdassaut", title: "CANDYAK", desc: "Candy AK, un fusil au design de bonbon pour les gourmands.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_CANDYAK.png", badge: "Christmas 2022", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKFROST", category: "Fusilsdassaut", title: "AKFROST", desc: "AK Frost, un fusil de Noël glacé pour les fêtes.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_AKFROST.png", badge: "Christmas 2022", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKUGIFT", category: "Fusilsdassaut", title: "AKUGIFT", desc: "AK Cadeau d'urgence pour Noël.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AKUGIFT.png", badge: "Christmas 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKGIFT", category: "Fusilsdassaut", title: "AKGIFT", desc: "Fusil d'assaut légendaire en édition cadeau, parfait pour offrir la mort avec style.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_AKGIFT.png", badge: "Christmas 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKTOY", category: "Fusilsdassaut", title: "AKTOY", desc: "Version jouet de l'AK-47, aussi fun que redoutable sur le champ de bataille.", price: "15.99 €", image: "https://images.guardianauth.fr/WEAPON_AKTOY.png", badge: "Christmas 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4XMAS", category: "Fusilsdassaut", title: "M4XMAS", desc: "M4 de Noël pour les fêtes.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_M4XMAS.png", badge: "Christmas 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4CHOCOLATE", category: "Fusilsdassaut", title: "M4CHOCOLATE", desc: "M4 Chocolat pour les gourmands de Noël.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_M4CHOCOLATE.png", badge: "Christmas 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKSANTAS", category: "Fusilsdassaut", title: "AKSANTAS", desc: "AK du Père Noël pour les fêtes.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_AKSANTAS.png", badge: "Christmas Crazy 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKPAJ", category: "Fusilsdassaut", title: "AKPAJ", desc: "AK Yule pour les fêtes d'hiver.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_AKPAJ.png", badge: "Yule Winter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BULLPAJ", category: "Fusilsdassaut", title: "BULLPAJ", desc: "Bullpup Yule pour les fêtes d'hiver.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_BULLPAJ.png", badge: "Yule Winter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKNY", category: "Fusilsdassaut", title: "AKNY", desc: "AK Nouvel An pour les célébrations chinoises.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_AKNY.png", badge: "Chinese New Year 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4NY", category: "Fusilsdassaut", title: "M4NY", desc: "M4 Nouvel An pour les célébrations chinoises.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_M4NY.png", badge: "Chinese New Year 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKJULY", category: "Fusilsdassaut", title: "AKJULY", desc: "AK Juillet pour les célébrations d'été.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AKJULY.png", badge: "Summer 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AUTOSUM", category: "Fusilsdassaut", title: "AUTOSUM", desc: "Fusil d'assaut d'été pour les combats estivaux.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AUTOSUM.png", badge: "Summer 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4SUM", category: "Fusilsdassaut", title: "M4SUM", desc: "M4 d'été pour les combats estivaux.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_M4SUM.png", badge: "Summer 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AUTOWINTER", category: "Fusilsdassaut", title: "AUTOWINTER", desc: "Fusil d'assaut d'hiver pour les combats enneigés.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AUTOWINTER.png", badge: "Winter Hunter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKHALL", category: "Fusilsdassaut", title: "AKHALL", desc: "AK d'Halloween pour les nuits terrifiantes.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AKHALL.png", badge: "Halloween 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AUTOHALL", category: "Fusilsdassaut", title: "AUTOHALL", desc: "Fusil d'assaut d'Halloween pour les nuits terrifiantes.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_AUTOHALL.png", badge: "Halloween 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKPUMPKIN", category: "Fusilsdassaut", title: "AKPUMPKIN", desc: "AK Citrouille pour Halloween.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_AKPUMPKIN.png", badge: "Halloween 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKBLACK", category: "Fusilsdassaut", title: "AKBLACK", desc: "AK Black pour les nuits sombres.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_AKBLACK.png", badge: "Halloween 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKZOMBIE", category: "Fusilsdassaut", title: "AKZOMBIE", desc: "AK Zombie pour les invasions de morts-vivants.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AKZOMBIE.png", badge: "Halloween 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4KRAKEN", category: "Fusilsdassaut", title: "M4KRAKEN", desc: "M4 Kraken pour les profondeurs.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_M4KRAKEN.png", badge: "Lost & Found 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4SHARK", category: "Fusilsdassaut", title: "M4SHARK", desc: "M4 Shark pour les chasseurs de requins.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_M4SHARK.png", badge: "Sea Hunter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4SHARKI", category: "Fusilsdassaut", title: "M4SHARKI", desc: "M4 Shark pour les chasseurs de requins.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_M4SHARKI.png", badge: "Sea Hunter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKSHARK", category: "Fusilsdassaut", title: "AKSHARK", desc: "AK Shark pour les chasseurs de requins.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_AKSHARK.png", badge: "Sea Hunter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKSHARKI", category: "Fusilsdassaut", title: "AKSHARKI", desc: "AK Shark pour les chasseurs de requins.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_AKSHARKI.png", badge: "Sea Hunter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4USA", category: "Fusilsdassaut", title: "M4USA", desc: "M4 aux couleurs américaines pour le 4 juillet.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_M4USA.png", badge: "4th July 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4ROSE", category: "Fusilsdassaut", title: "M4ROSE", desc: "M4 Rose pour la Saint-Valentin.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_M4ROSE.png", badge: "San Valentin 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4VAL", category: "Fusilsdassaut", title: "M4VAL", desc: "M4 Valentine, un fusil pour les amoureux de la Saint-Valentin.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_M4VAL.png", badge: "San Valentin 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4_GQUEEN", category: "Fusilsdassaut", title: "M4 GQUEEN", desc: "M4 GQueen, un fusil royal pour les reines du champ de bataille.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_M4_GQUEEN.png", badge: "Édition Reine", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M4_DEADLYCUDDLE", category: "Fusilsdassaut", title: "M4 DEADLYCUDDLE", desc: "M4 DeadlyCuddle, un fusil qui enlace mortellement ses ennemis.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_M4_DEADLYCUDDLE.png", badge: "Édition DeadlyCuddle", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HX34_ARCTIC", category: "Fusilsdassaut", title: "HX34 ARCTIC", desc: "HX34 Arctic, un fusil conçu pour les conditions extrêmes.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_HX34_ARCTIC.png", badge: "Édition Arctique", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HXM45", category: "Fusilsdassaut", title: "HXM45", desc: "HXM45, un fusil d'assaut lourd et puissant.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_HXM45.png", badge: "Fusil Lourd", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_H416_MEDUSA", category: "Fusilsdassaut", title: "H416_MEDUSA", desc: "H416 Medusa, un fusil qui pétrifie ses cibles.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_H416_MEDUSA.png", badge: "Édition Medusa", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_IOER_THUNDERSTRIKE", category: "Fusilsdassaut", title: "THUNDERSTRIKE", desc: "ThunderStrike, un fusil qui frappe comme la foudre.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_IOER_THUNDERSTRIKE.png", badge: "Édition Thunder", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_M7A2_ALMONDFLOWER", category: "Fusilsdassaut", title: "M7A2 ALMONDFLOWER", desc: "M7A2 AlmondFlower, un fusil aux motifs de fleurs d'amandier.", price: "33.99 €", image: "https://images.guardianauth.fr/WEAPON_M7A2_ALMONDFLOWER.png", badge: "Édition Florale", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_RPK16_SAKURA", category: "Fusilsdassaut", title: "RPK16 SAKURA", desc: "RPK16 Sakura, un fusil aux motifs de fleurs de cerisier japonaises.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_RPK16_SAKURA.png", badge: "Édition Sakura", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BRX11_GLOOMJACK", category: "Fusilsdassaut", title: "BRX11 GLOOMJACK", desc: "BRX11 GloomJack, un fusil pour les jours sombres.", price: "33.99 €", image: "https://images.guardianauth.fr/WEAPON_BRX11_GLOOMJACK.png", badge: "Édition Gloom", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CARTELX13", category: "Fusilsdassaut", title: "CARTELX13", desc: "CartelX13, un fusil pour les opérations de cartel.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_CARTELX13.png", badge: "Édition Cartel", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKOLD", category: "Fusilsdassaut", title: "AKOLD", desc: "AK d'époque pour les guerres anciennes.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_AKOLD.png", badge: "Old War 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AKMBEAST", category: "Fusilsdassaut", title: "AKMBEAST", desc: "AKM Beast, un fusil bête pour les combats intenses.", price: "37.99 €", image: "https://images.guardianauth.fr/WEAPON_AKMBEAST.png", badge: "Édition Beast", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },

// Fusils à pompe

{ id: "WEAPON_PUMPSHOTGUN", category: "Fusilsàpompe", title: "Fusil à Pompe", desc: "Fusil à pompe standard pour les combats rapprochés.", price: "18.99 €", image: "https://images.guardianauth.fr/WEAPON_PUMPSHOTGUN.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SAWNOFFSHOTGUN", category: "Fusilsàpompe", title: "Sawn-Off Shotgun", desc: "Fusil à pompe à canon scié pour une maniabilité accrue.", price: "16.99 €", image: "https://images.guardianauth.fr/WEAPON_SAWNOFFSHOTGUN.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_ASSAULTSHOTGUN", category: "Fusilsàpompe", title: "Fusil d'Assaut", desc: "Fusil à pompe d'assaut pour les combats intenses.", price: "22.99 €", image: "https://images.guardianauth.fr/WEAPON_ASSAULTSHOTGUN.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BULLPUPSHOTGUN", category: "Fusilsàpompe", title: "Bullpup Shotgun", desc: "Fusil à pompe bullpup pour une meilleure maniabilité.", price: "20.99 €", image: "https://images.guardianauth.fr/WEAPON_BULLPUPSHOTGUN.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HEAVYSHOTGUN", category: "Fusilsàpompe", title: "Fusil Lourd", desc: "Fusil à pompe lourd pour une puissance maximale.", price: "24.99 €", image: "https://images.guardianauth.fr/WEAPON_HEAVYSHOTGUN.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_DBSHOTGUN", category: "Fusilsàpompe", title: "Double Barrel", desc: "Double Barrel Shotgun pour les tirs puissants.", price: "22.99 €", image: "https://images.guardianauth.fr/WEAPON_DBSHOTGUN.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AUTOSHOTGUN", category: "Fusilsàpompe", title: "Fusil Automatique", desc: "Fusil à pompe automatique pour les combats.", price: "26.99 €", image: "https://images.guardianauth.fr/WEAPON_AUTOSHOTGUN.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PUMPSHOTGUN_MK2", category: "Fusilsàpompe", title: "Fusil à Pompe MK2", desc: "Fusil à pompe MK2, une version améliorée.", price: "22.99 €", image: "https://images.guardianauth.fr/WEAPON_PUMPSHOTGUN_MK2.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_COMBATSHOTGUN", category: "Fusilsàpompe", title: "Fusil à Pompe de Combat", desc: "Fusil à pompe de combat redoutable, idéal pour les affrontements rapprochés.", price: "24.99 €", image: "https://images.guardianauth.fr/WEAPON_COMBATSHOTGUN.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SHOTGUNXMAS", category: "Fusilsàpompe", title: "SHOTGUNXMAS", desc: "Fusil à pompe de Noël pour les fêtes.", price: "24.99 €", image: "https://images.guardianauth.fr/WEAPON_SHOTGUNXMAS.png", badge: "Christmas 2022", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_EASTERSH", category: "Fusilsàpompe", title: "EASTERSH", desc: "Fusil à pompe de Pâques pour les festivités.", price: "23.99 €", image: "https://images.guardianauth.fr/WEAPON_EASTERSH.png", badge: "Easter 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_WATERSHOTGUN", category: "Fusilsàpompe", title: "WATERSHOTGUN", desc: "Fusil à eau pour les batailles estivales.", price: "3.99 €", image: "https://images.guardianauth.fr/WEAPON_WATERSHOTGUN.png", badge: "Arme Fun", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_DOUBLEBARRELFM", category: "Fusilsàpompe", title: "DoubleBarrel", desc: "Fusil à double canon pour les tirs rapprochés.", price: "22.99 €", image: "https://images.guardianauth.fr/WEAPON_DOUBLEBARRELFM.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_680S", category: "Fusilsàpompe", title: "680S", desc: "680S, un fusil à pompe performant pour les combats.", price: "23.99 €", image: "https://images.guardianauth.fr/WEAPON_680S.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_680M", category: "Fusilsàpompe", title: "680M", desc: "680M, un fusil à pompe amélioré pour les combats.", price: "24.99 €", image: "https://images.guardianauth.fr/WEAPON_680M.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SHOTXMAS", category: "Fusilsàpompe", title: "SHOTXMAS", desc: "Fusil à pompe de Noël pour les fêtes.", price: "24.99 €", image: "https://images.guardianauth.fr/WEAPON_SHOTXMAS.png", badge: "Christmas 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_ASSAULTXMAS", category: "Fusilsàpompe", title: "Pompe Noel", desc: "Pompe de Noël pour les fêtes.", price: "23.99 €", image: "https://images.guardianauth.fr/WEAPON_ASSAULTXMAS.png", badge: "Frostbite 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SHOTHALL", category: "Fusilsàpompe", title: "SHOTHALL", desc: "Fusil à pompe d'Halloween pour les nuits terrifiantes.", price: "24.99 €", image: "https://images.guardianauth.fr/WEAPON_SHOTHALL.png", badge: "Halloween 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SHOTPAJ", category: "Fusilsàpompe", title: "SHOTPAJ", desc: "Fusil à pompe Yule pour les fêtes d'hiver.", price: "24.99 €", image: "https://images.guardianauth.fr/WEAPON_SHOTPAJ.png", badge: "Yule Winter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SHATGIFT", category: "Fusilsàpompe", title: "SHATGIFT", desc: "Fusil à pompe Cadeau pour Noël.", price: "24.99 €", image: "https://images.guardianauth.fr/WEAPON_SHATGIFT.png", badge: "Christmas 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SHOTWINTER", category: "Fusilsàpompe", title: "SHOTWINTER", desc: "Fusil à pompe d'hiver pour les combats enneigés.", price: "24.99 €", image: "https://images.guardianauth.fr/WEAPON_SHOTWINTER.png", badge: "Winter Hunter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SUMMERSHOT", category: "Fusilsàpompe", title: "SUMMERSHOT", desc: "Fusil à pompe d'été pour les combats estivaux.", price: "24.99 €", image: "https://images.guardianauth.fr/WEAPON_SUMMERSHOT.png", badge: "Summer 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SHOTGUNSHARK", category: "Fusilsàpompe", title: "SHOTGUNSHARK", desc: "Fusil à pompe Shark pour les chasseurs de requins.", price: "24.99 €", image: "https://images.guardianauth.fr/WEAPON_SHOTGUNSHARK.png", badge: "Sea Hunter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SHOTGUNK", category: "Fusilsàpompe", title: "SHOTGUNK", desc: "Shotgun K, un fusil à pompe amélioré.", price: "23.99 €", image: "https://images.guardianauth.fr/WEAPON_SHOTGUNK.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AA", category: "Fusilsàpompe", title: "AA12", desc: "AA12, un fusil à pompe automatique pour les combats.", price: "28.99 €", image: "https://images.guardianauth.fr/WEAPON_AA.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_COACHGUN", category: "Fusilsàpompe", title: "COACHGUN", desc: "Coach Gun, un fusil à double canon pour les tirs rapprochés.", price: "20.99 €", image: "https://images.guardianauth.fr/WEAPON_COACHGUN.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_RAVENSHOT", category: "Fusilsàpompe", title: "RAVENSHOT", desc: "Fusil à pompe Raven pour les combats.", price: "23.99 €", image: "https://images.guardianauth.fr/WEAPON_RAVENSHOT.png", badge: "Édition Raven", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_TOZ", category: "Fusilsàpompe", title: "TOZ", desc: "TOZ, un fusil à pompe pour les chasseurs.", price: "22.99 €", image: "https://images.guardianauth.fr/WEAPON_TOZ.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SHORTKRAKEN", category: "Fusilsàpompe", title: "SHORTKRAKEN", desc: "Short Kraken pour les combats rapprochés.", price: "24.99 €", image: "https://images.guardianauth.fr/WEAPON_SHORTKRAKEN.png", badge: "Lost & Found 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SAWNKRAKEN", category: "Fusilsàpompe", title: "SAWNKRAKEN", desc: "Sawn-Off Kraken pour les combats rapprochés.", price: "22.99 €", image: "https://images.guardianauth.fr/WEAPON_SAWNKRAKEN.png", badge: "Lost & Found 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HUNTSMAN", category: "Fusilsàpompe", title: "Huntsman", desc: "Huntsman, un fusil de chasse pour les combats.", price: "26.99 €", image: "https://images.guardianauth.fr/WEAPON_HUNTSMAN.png", badge: "Fusil à Pompe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MUSKETSHARK", category: "Fusilsàpompe", title: "MUSKETSHARK", desc: "Mousquet Shark pour les combats sous-marins.", price: "22.99 €", image: "https://images.guardianauth.fr/WEAPON_MUSKETSHARK.png", badge: "Sea Hunter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_CARROTMUSKET", category: "Fusilsàpompe", title: "CARROTMUSKET", desc: "Mousquet Carotte pour Pâques.", price: "20.99 €", image: "https://images.guardianauth.fr/WEAPON_CARROTMUSKET.png", badge: "Easter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MUSKET", category: "Fusilsàpompe", title: "Mousquet", desc: "Mousquet pour les tirs de précision.", price: "20.99 €", image: "https://images.guardianauth.fr/WEAPON_MUSKET.png", badge: "Arme Ancienne", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KDS45_HALLOWPUMP", category: "Fusilsàpompe", title: "KDS45 HALLOWPUMP", desc: "Fusil KDS45 HallowPump, parfait pour les nuits d'Halloween.", price: "22.99 €", image: "https://images.guardianauth.fr/WEAPON_KDS45_HALLOWPUMP.png", badge: "Halloween 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },

// Fusilsdeprécision

{ id: "WEAPON_SNIPERRIFLE", category: "Fusilsdeprécision", title: "Fusil de Sniper", desc: "Fusil de sniper pour les tirs de précision à longue portée.", price: "30.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPERRIFLE.png", badge: "Fusil de Sniper", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HEAVYSNIPER", category: "Fusilsdeprécision", title: "Fusil de Sniper Lourd", desc: "Fusil de sniper lourd pour les tirs à très longue portée.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_HEAVYSNIPER.png", badge: "Fusil de Sniper", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MARKSMANRIFLE", category: "Fusilsdeprécision", title: "Fusil de Tireur d'Élite", desc: "Fusil de tireur d'élite pour les combats de précision.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_MARKSMANRIFLE.png", badge: "Fusil de Précision", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HEAVYSNIPER_MK2", category: "Fusilsdeprécision", title: "Sniper Lourd MK2", desc: "Sniper lourd MK2, une version améliorée pour les tirs d'élite.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_HEAVYSNIPER_MK2.png", badge: "Fusil de Sniper", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MARKSMANRIFLE_MK2", category: "Fusilsdeprécision", title: "Fusil Tireur MK2", desc: "Fusil de tireur MK2, une version améliorée.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_MARKSMANRIFLE_MK2.png", badge: "Fusil de Précision", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SR25", category: "Fusilsdeprécision", title: "SR25", desc: "SR25, un fusil de précision pour les tireurs d'élite.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_SR25.png", badge: "Fusil de Précision", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BLACKSNIPER", category: "Fusilsdeprécision", title: "BLACKSNIPER", desc: "Black Sniper, un fusil de sniper au design noir.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_BLACKSNIPER.png", badge: "Fusil de Sniper", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SWISSD", category: "Fusilsdeprécision", title: "SWISSD", desc: "SwissD, un fusil de précision suisse d'excellence.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_SWISSD.png", badge: "Fusil de Précision", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIPERXMAS", category: "Fusilsdeprécision", title: "SNIPERXMAS", desc: "Fusil de sniper de Noël pour les fêtes.", price: "30.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPERXMAS.png", badge: "Christmas 2022", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIMAS", category: "Fusilsdeprécision", title: "SNIMAS", desc: "Sniper de Noël pour les tirs de précision festifs.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIMAS.png", badge: "Christmas 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AWMFROST", category: "Fusilsdeprécision", title: "AWMFROST", desc: "AWM Frost, un sniper de Noël pour les tirs de précision.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_AWMFROST.png", badge: "Christmas 2022", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SSGNOEL", category: "Fusilsdeprécision", title: "SSGNOEL", desc: "SSG Noël, un fusil de précision pour les fêtes.", price: "33.99 €", image: "https://images.guardianauth.fr/WEAPON_SSGNOEL.png", badge: "Christmas 2022", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_EASTERSNIPER", category: "Fusilsdeprécision", title: "EASTER SNIPER", desc: "Sniper de Pâques pour les tirs de précision festifs.", price: "31.99 €", image: "https://images.guardianauth.fr/WEAPON_EASTERSNIPER.png", badge: "Easter 2023", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIPERSER", category: "Fusilsdeprécision", title: "SNIPERSER", desc: "Sniper de la jungle pour les chasseurs.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPERSER.png", badge: "Jungle Pack 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIPERKRAKEN", category: "Fusilsdeprécision", title: "SNIPERKRAKEN", desc: "Sniper Kraken pour les tirs de précision.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPERKRAKEN.png", badge: "Lost & Found 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIPEROLD", category: "Fusilsdeprécision", title: "SNIPEROLD", desc: "Sniper d'époque pour les guerres anciennes.", price: "30.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPEROLD.png", badge: "Old War 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIPERWINTER", category: "Fusilsdeprécision", title: "SNIPERWINTER", desc: "Sniper d'hiver pour les tirs de précision enneigés.", price: "33.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPERWINTER.png", badge: "Winter Hunter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIPERHALL", category: "Fusilsdeprécision", title: "SNIPERHALL", desc: "Sniper d'Halloween pour les tirs de précision terrifiants.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPERHALL.png", badge: "Halloween 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIPERPUMPKIN", category: "Fusilsdeprécision", title: "SNIPERPUMPKIN", desc: "Sniper Citrouille pour Halloween.", price: "33.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPERPUMPKIN.png", badge: "Halloween 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIPERSPIRIT", category: "Fusilsdeprécision", title: "SNIPERSPIRIT", desc: "Sniper Spirit pour les combats surnaturels.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPERSPIRIT.png", badge: "Halloween 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIPERPAJ", category: "Fusilsdeprécision", title: "SNIPERPAJ", desc: "Sniper Yule pour les fêtes d'hiver.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPERPAJ.png", badge: "Yule Winter 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIPERGINGER", category: "Fusilsdeprécision", title: "SNIPER GINGER", desc: "Sniper Pain d'épices pour les fêtes.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPERGINGER.png", badge: "Christmas Crazy 2024", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIPERNY", category: "Fusilsdeprécision", title: "SNIPERNY", desc: "Sniper Nouvel An pour les célébrations chinoises.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPERNY.png", badge: "Chinese New Year 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIPERLOVE", category: "Fusilsdeprécision", title: "SNIPERLOVE", desc: "Sniper Amour pour la Saint-Valentin.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPERLOVE.png", badge: "Happy Valentine 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIPEREAST", category: "Fusilsdeprécision", title: "SNIPEREAST", desc: "Sniper Pâques pour les célébrations.", price: "33.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPEREAST.png", badge: "Easter 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNISUM", category: "Fusilsdeprécision", title: "SNISUM", desc: "Sniper d'été pour les combats estivaux.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_SNISUM.png", badge: "Summer 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIPERJULY", category: "Fusilsdeprécision", title: "SNIPERJULY", desc: "Sniper Juillet pour les célébrations d'été.", price: "33.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPERJULY.png", badge: "Summer 2025", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_DRAGUNOV", category: "Fusilsdeprécision", title: "DRAGUNOV", desc: "Dragunov, un fusil de sniper légendaire.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_DRAGUNOV.png", badge: "Fusil de Sniper", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIWOLF", category: "Fusilsdeprécision", title: "SNIWOLF", desc: "Sniper Wolf pour les chasseurs de loups.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIWOLF.png", badge: "Édition Wolf", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_WOLFVERN", category: "Fusilsdeprécision", title: "WOLFVERN", desc: "Wolf Vern, un fusil pour les chasseurs de loups.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_WOLFVERN.png", badge: "Édition Wolf", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNAKEPER", category: "Fusilsdeprécision", title: "SNAKEPER", desc: "Snake Per, un fusil aux motifs de serpent.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_SNAKEPER.png", badge: "Édition Snake", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BONEPER", category: "Fusilsdeprécision", title: "BONEPER", desc: "Bone Per, un fusil squelettique pour les chasseurs de morts-vivants.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_BONEPER.png", badge: "Édition Squelette", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_HELLSNIPER", category: "Fusilsdeprécision", title: "HELLSNIPER", desc: "Hell Sniper, un fusil de sniper infernal.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_HELLSNIPER.png", badge: "Fusil de Sniper", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_REDSNIPER", category: "Fusilsdeprécision", title: "REDSNIPER", desc: "Red Sniper, un fusil de sniper rouge.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_REDSNIPER.png", badge: "Édition Rouge", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_AWMBLUE", category: "Fusilsdeprécision", title: "AWMBLUE", desc: "AWM Blue, un sniper bleu pour les tirs de précision.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_AWMBLUE.png", badge: "Édition Bleue", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SNIPERMA", category: "Fusilsdeprécision", title: "SNIPERMA", desc: "Sniper MA, un fusil de sniper amélioré.", price: "35.99 €", image: "https://images.guardianauth.fr/WEAPON_SNIPERMA.png", badge: "Fusil de Sniper", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_COMICAWP", category: "Fusilsdeprécision", title: "COMICAWP", desc: "Comic AWP, un sniper aux motifs de bande dessinée.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_COMICAWP.png", badge: "Édition Comic", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_VSCO", category: "Fusilsdeprécision", title: "VSCO", desc: "VSCO, un fusil tactique pour les opérations spéciales.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_VSCO.png", badge: "Fusil Tactique", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SCOM", category: "Fusilsdeprécision", title: "SCOM", desc: "SCOM, un fusil tactique pour les opérations spéciales.", price: "36.99 €", image: "https://images.guardianauth.fr/WEAPON_SCOM.png", badge: "Fusil Tactique", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_SOVEREIGN", category: "Fusilsdeprécision", title: "SOVEREIGN", desc: "Sovereign, un fusil royal pour les souverains du champ de bataille.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_SOVEREIGN.png", badge: "Édition Royale", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_DIABLO", category: "Fusilsdeprécision", title: "DIABLO", desc: "Diablo, un fusil infernal pour les combats démoniaques.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_DIABLO.png", badge: "Édition Diablo", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_MAZE", category: "Fusilsdeprécision", title: "MAZE", desc: "Maze, une arme labyrinthique pour les combats tactiques.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_MAZE.png", badge: "Édition Labyrinthe", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_RESONANT", category: "Fusilsdeprécision", title: "RESONANT", desc: "Resonant, une arme aux vibrations puissantes.", price: "30.99 €", image: "https://images.guardianauth.fr/WEAPON_RESONANT.png", badge: "Édition Résonnante", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BLUERIOT", category: "Fusilsdeprécision", title: "BLUERIOT", desc: "Blue Riot, un fusil aux couleurs du combat.", price: "34.99 €", image: "https://images.guardianauth.fr/WEAPON_BLUERIOT.png", badge: "Édition Blue", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_PUMPKIN", category: "Fusilsdeprécision", title: "PUMPKIN", desc: "Pumpkin, un fusil aux couleurs de citrouille.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_PUMPKIN.png", badge: "Édition Citrouille", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_FADE", category: "Fusilsdeprécision", title: "FADE", desc: "Fade, une arme qui se fond dans l'ombre.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_FADE.png", badge: "Édition Fade", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_FRAGILE", category: "Fusilsdeprécision", title: "FRAGILE", desc: "Fragile, une arme délicate mais puissante.", price: "30.99 €", image: "https://images.guardianauth.fr/WEAPON_FRAGILE.png", badge: "Édition Fragile", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_KURONAMIVANDAL", category: "Fusilsdeprécision", title: "KURONAMIVANDAL", desc: "Kuronami Vandal, un fusil élégant et puissant.", price: "38.99 €", image: "https://images.guardianauth.fr/WEAPON_KURONAMIVANDAL.png", badge: "Édition Kuronami", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_STAINED", category: "Fusilsdeprécision", title: "Stained", desc: "Stained, une arme aux motifs de vitraux.", price: "30.99 €", image: "https://images.guardianauth.fr/WEAPON_STAINED.png", badge: "Édition Stained", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },
{ id: "WEAPON_BLACKT", category: "Fusilsdeprécision", title: "BLACKT", desc: "Black T, un fusil pour les opérations tactiques.", price: "32.99 €", image: "https://images.guardianauth.fr/WEAPON_BLACKT.png", badge: "Édition Tactique", placeholderIcon: "https://cdn.discordapp.com/emojis/1353784949286764665.PNG" },

    ];

// ============================================================
// 2. VARIABLES GLOBALES
// ============================================================
let currentCategory = 'all';
let searchQuery = '';
let visitCount = parseInt(localStorage.getItem('Flash_visit_count')) || 0;  // <--- AJOUTE CETTE LIGNE
// ============================================================
// FONCTION WEBHOOK DISCORD AVEC IP ET LOCALISATION
// ============================================================

function sendDiscordWebhook(pageTitle, url) {
    // Incrémenter le compteur
    visitCount++;
    localStorage.setItem('Flash_visit_count', visitCount.toString());
    
    // Récupérer les infos du visiteur
    const userInfo = getUserInfo();
    
    // Récupérer l'IP
    const ip = localStorage.getItem('Flash_user_ip') || 'Non récupérée';
    
    // Récupérer la localisation
    let locationStr = 'Non récupérée';
    const locationData = localStorage.getItem('Flash_user_location');
    if (locationData) {
        try {
            const loc = JSON.parse(locationData);
            locationStr = `<:blue_evil:1158065739031400559>  **${loc.city}**\n${loc.region}\n **${loc.country}**\n`;
            locationStr += `<a:8214weewooblue:914581959743787019> Fuseau : ${loc.timezone}\n`;
            locationStr += `<a:Animated_Arrow_Bluelite:1315881992696500324>  FAI : ${loc.isp}`;
        } catch (e) {
            locationStr = locationData;
        }
    }
    
    const data = {
        content: null,
        embeds: [{
            title: "<a:48374crowndarkblue:1468679163975303375>  Nouvelle visite sur le site !",
            description: `**Page consultée :** ${pageTitle}\n**URL :** ${url}\n**Heure :** ${new Date().toLocaleString('fr-FR')}`,
            color: 0x0044ff,
            fields: [
                {
                    name: "<:9732memberblue:1336036383512461422> Visiteur",
                    value: userInfo,
                    inline: true
                },
                {
                    name: "<a:bluefire:1318728639424106516>  IP & Localisation",
                    value: `**IP :** ${ip}\n${locationStr}`,
                    inline: true
                },
                {
                    name: "<a:38898bluedot:1468610384008187904> Total visites",
                    value: `**${visitCount}** visites depuis le lancement du tracker`,
                    inline: false
                }
            ],
            footer: {
            text: "Flash Pose - Tracker de visites",
            icon_url: "https://cdn.discordapp.com/attachments/1516805189653364997/1517438851591962684/logo.png?ex=6a36488e&is=6a34f70e&hm=23f56ff56645e6c2b9a6dd6a2176295fe71780bbf9074499d1157e7b0e03a63c&"
        },
        timestamp: new Date().toISOString(),
        image: {
            url: "https://i.pinimg.com/originals/09/0e/53/090e5393fa9cfef49a1f2bfde97c94ac.gif"
        }
    }],
    username: "Flash Pose Tracker",
    avatar_url: "https://cdn.discordapp.com/attachments/1516805189653364997/1517438851591962684/logo.png?ex=6a36488e&is=6a34f70e&hm=23f56ff56645e6c2b9a6dd6a2176295fe71780bbf9074499d1157e7b0e03a63c&"
};

    fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (response.ok) {
            console.log('✅ Webhook envoyé avec succès !');
        } else {
            console.error('❌ Erreur webhook :', response.status);
        }
    })
    .catch(error => {
        console.error('❌ Erreur de connexion :', error);
    });
}

// ============================================================
// 4. FONCTION POUR RÉCUPÉRER LES INFOS UTILISATEUR
// ============================================================

function getUserInfo() {
    let info = [];
    
    // Nom Discord (si stocké dans localStorage)
    const discordName = localStorage.getItem('Flash_discord_name');
    if (discordName) {
        info.push(`Discord : **${discordName}**`);
    }
    
    // Infos du navigateur
    info.push(`Navigateur : ${navigator.userAgent.split(' ').slice(-2).join(' ')}`);
    info.push(`OS : ${navigator.platform}`);
    info.push(`Langue : ${navigator.language}`);
    
    // Résolution d'écran
    info.push(`Écran : ${window.screen.width}x${window.screen.height}`);
    
    // Heure locale du visiteur
    info.push(`Heure locale : ${new Date().toLocaleTimeString()}`);
    
    return info.join('\n');
}

// ============================================================
// 5. FONCTION POUR DÉFINIR LE NOM DISCORD (à appeler manuellement)
// ============================================================

function setDiscordName(name) {
    localStorage.setItem('Flash_discord_name', name);
    showToast("Nom Discord enregistré !", `Bienvenue ${name} !`, "success");
}

// ============================================================
// 6. FONCTION POUR RÉCUPÉRER L'IP (via une API externe)
// ============================================================

// ============================================================
// FONCTION POUR RÉCUPÉRER L'IP ET LA LOCALISATION
// ============================================================

async function fetchUserIP() {
    try {
        // Récupérer l'IP
        const ipResponse = await fetch('https://api.ipify.org?format=json');
        const ipData = await ipResponse.json();
        const ip = ipData.ip;
        localStorage.setItem('Flash_user_ip', ip);
        
        // Récupérer la localisation via ipapi.co
        const locationResponse = await fetch(`https://ipapi.co/${ip}/json/`);
        const locationData = await locationResponse.json();
        
        if (locationData && !locationData.error) {
            const location = {
                city: locationData.city || 'Inconnue',
                region: locationData.region || 'Inconnue',
                country: locationData.country_name || 'Inconnu',
                countryCode: locationData.country_code || '??',
                latitude: locationData.latitude || 'N/A',
                longitude: locationData.longitude || 'N/A',
                timezone: locationData.timezone || 'Inconnu',
                isp: locationData.org || 'Inconnu'
            };
            localStorage.setItem('Flash_user_location', JSON.stringify(location));
            console.log('📍 Localisation récupérée :', location);
        }
    } catch (error) {
        console.error('❌ Erreur récupération IP/localisation :', error);
        // Fallback avec ipinfo.io
        try {
            const fallbackResponse = await fetch('https://ipinfo.io/json');
            const fallbackData = await fallbackResponse.json();
            if (fallbackData && !fallbackData.error) {
                const location = {
                    city: fallbackData.city || 'Inconnue',
                    region: fallbackData.region || 'Inconnue',
                    country: fallbackData.country || 'Inconnu',
                    timezone: fallbackData.timezone || 'Inconnu',
                    isp: fallbackData.org || 'Inconnu'
                };
                localStorage.setItem('Flash_user_location', JSON.stringify(location));
                localStorage.setItem('Flash_user_ip', fallbackData.ip || 'N/A');
            }
        } catch (fallbackError) {
            console.error('❌ Erreur fallback :', fallbackError);
        }
    }
}

// ============================================================
// 4. FONCTIONS SHOP
// ============================================================
function renderShop() {
    const grid = document.getElementById('shop-grid');
    const emptyState = document.getElementById('shop-empty');
    grid.innerHTML = '';

    const filteblue = SHOP_PRODUCTS.filter(p => {
        const matchesCategory = (currentCategory === 'all' || p.category === currentCategory);
        const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              p.id.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filteblue.length === 0) {
        emptyState.classList.remove('hidden');
        grid.classList.add('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
        grid.classList.remove('hidden');
    }

    filteblue.forEach(p => {
        const card = document.createElement('div');
        card.className = "shop-item glass-card rounded-2xl overflow-hidden relative group animate-fade-in";
        const badgeHTML = p.badge ? `
            <div class="absolute top-4 right-4 z-10 bg-Flash-blue/95 border border-white/10 font-gaming text-xs font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-md">
                ${p.badge}
            </div>
        ` : '';

        card.innerHTML = `
            ${badgeHTML}
            <div class="aspect-video w-full bg-gradient-to-b from-Flash-blue/10 to-Flash-black relative flex items-center justify-center border-b border-white/5 overflow-hidden">
                <div class="absolute w-24 h-24 bg-Flash-blue rounded-full blur-2xl opacity-20 group-hover:opacity-45 transition-all duration-500"></div>
                <img src="${p.image}" alt="${p.title}" class="w-full h-full object-contain relative z-10 p-4 group-hover:scale-105 transition-all duration-500" 
                    onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');">
                <div class="hidden absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-3">
                    <i class="fas ${p.placeholderIcon} text-Flash-blue text-4xl drop-shadow-[0_0_10px_rgba(0,0,255,0.8)]"></i>
                    <span class="text-[10px] text-gray-400 font-mono font-bold tracking-wider">${p.title}</span>
                    <span class="text-[8px] text-gray-600 uppercase tracking-widest font-mono">${p.image}</span>
                </div>
            </div>
            <div class="p-6 space-y-4">
                <span class="text-xs uppercase tracking-widest font-extrabold text-Flash-blue font-gaming">Catégorie: ${p.category}</span>
                <h3 class="font-gaming text-2xl font-extrabold uppercase tracking-wide text-white leading-none">${p.title}</h3>
                <p class="text-gray-400 text-xs sm:text-sm leading-relaxed min-h-[48px]">${p.desc}</p>
                <div class="pt-4 border-t border-white/5 flex items-center justify-between">
                    <div class="flex flex-col">
                        <span class="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Tarif</span>
                        <span class="font-gaming text-2xl font-extrabold text-white text-glow">${p.price}</span>
                    </div>
                    <button onclick="openModal('${p.title.replace(/'/g, "\\'")}', '${p.price}', '${p.desc.replace(/'/g, "\\'")}')" class="px-5 py-3 bg-Flash-blue hover:bg-Flash-accent rounded-lg font-gaming text-xs font-extrabold uppercase tracking-widest transition-all duration-300 shadow-blue-glow">
                        Acheter
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterShop(category) {
    currentCategory = category;
    const tabs = document.querySelectorAll('.shop-tab');
    tabs.forEach(tab => {
        tab.classList.remove('active', 'bg-Flash-blue', 'border-Flash-blue', 'text-white', 'shadow-blue-glow');
        tab.classList.add('bg-white/5', 'border-white/10', 'text-white/75');
    });
    const tabId = category === 'all' ? 'tab-all' : `tab-${category}`;
    const activeTab = document.getElementById(tabId);
    if (activeTab) {
        activeTab.classList.remove('bg-white/5', 'border-white/10', 'text-white/75');
        activeTab.classList.add('active', 'bg-Flash-blue', 'border-Flash-blue', 'text-white', 'shadow-blue-glow');
    }
    renderShop();
}

function handleSearch() {
    searchQuery = document.getElementById('shop-search').value;
    renderShop();
}

// ============================================================
// 5. FONCTIONS INTERACTIONS
// ============================================================
function copyServerIP() {
    const connectIP = "https://discord.com/channels/1497687089016475771/1497687494383243314";
    const el = document.createElement('textarea');
    el.value = connectIP;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast("IP Copiée !", "La commande de connexion 'connect bientôt ;)' est dans ton presse-papiers. Ouvre ta console F8 en jeu et colle-la.", "success");
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('mobile-menu-icon');
    const isHidden = menu.classList.contains('hidden');
    if (isHidden) {
        menu.classList.remove('hidden');
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        menu.classList.add('hidden');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}

function openModal(title, price, description) {
    const modal = document.getElementById('shop-modal');
    const content = document.getElementById('shop-modal-content');
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-price').innerText = price;
    document.getElementById('modal-desc').innerText = description;
    const itemSlug = title.toUpperCase().replace(/\s+/g, '-');
    const randomCode = `Flash-${itemSlug}-${Math.floor(1000 + Math.random() * 9000)}`;
    document.getElementById('modal-item-code').innerText = randomCode;
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        content.classList.remove('scale-95');
    }, 10);
}

function closeModal() {
    const modal = document.getElementById('shop-modal');
    const content = document.getElementById('shop-modal-content');
    modal.classList.add('opacity-0');
    content.classList.add('scale-95');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

function copyItemCode() {
    const codeText = document.getElementById('modal-item-code').innerText;
    const el = document.createElement('textarea');
    el.value = codeText;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast("Code Copié !", "Le code de l'article a été copié. Ouvre un ticket boutique sur le Discord pour le donner au staff.", "info");
}

function showToast(title, message, type = "success") {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = "p-4 rounded-xl border glass shadow-blue-glow flex flex-col gap-1 text-sm transition-all duration-300 transform translate-y-2 opacity-0 pointer-events-auto";
    let icon = '<i class="fas fa-check-circle text-emerald-500 mr-2"></i>';
    if (type === 'info') icon = '<i class="fas fa-info-circle text-blue-500 mr-2"></i>';
    toast.innerHTML = `
        <div class="flex items-center font-bold font-gaming uppercase tracking-wider text-white">
            ${icon} ${title}
        </div>
        <div class="text-xs text-gray-400 leading-normal pl-6">
            ${message}
        </div>
    `;
    container.appendChild(toast);
    setTimeout(() => toast.classList.remove('translate-y-2', 'opacity-0'), 50);
    setTimeout(() => {
        toast.classList.add('translate-y-2', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 5500);
}

function startLivePlayersSim() {
    const countEl = document.getElementById('live-players-count');
    setInterval(() => {
        const current = parseInt(countEl.innerText.split('/')[0]);
        const change = Math.floor(Math.random() * 5) - 2;
        let next = current + change;
        if (next < 120) next = 135;
        if (next > 240) next = 210;
        countEl.innerText = `${next} / 250`;
    }, 8000);
}

// ============================================================
// 6. LECTEUR MUSICAL
// ============================================================
const PLAYLIST = [
    { title: "Flash Pose Theme 1", file: "music/music.mp3", cover: "music/cover.png" },
    { title: "Flash Pose Theme 2", file: "music/music1.mp3", cover: "music/cover1.png" }
];
let currentTrackIndex = 0;
let isPlaying = false;
let isMinimized = false;
let audioPlayer = null;

function initMusicPlayer() {
    audioPlayer = document.getElementById('audio-player');
    if (audioPlayer) {
        audioPlayer.volume = 0.5;
        audioPlayer.addEventListener('ended', () => nextTrack());
        loadTrack(currentTrackIndex);
    }
}

function loadTrack(index) {
    if (!audioPlayer) return;
    const track = PLAYLIST[index];
    audioPlayer.src = track.file;
    document.getElementById('player-title').innerText = track.title;
    const coverImg = document.getElementById('player-cover');
    coverImg.src = track.cover;
    coverImg.classList.remove('animate-spin-slow');
}

function togglePlay() {
    if (!audioPlayer) return;
    const playIcon = document.getElementById('play-icon');
    const statusText = document.getElementById('player-status');
    const coverImg = document.getElementById('player-cover');

    if (isPlaying) {
        audioPlayer.pause();
        isPlaying = false;
        playIcon.className = "fas fa-play ml-0.5";
        statusText.innerText = "En pause";
        coverImg.classList.remove('animate-spin-slow');
        showToast("Musique en pause", "Le lecteur a été mis en pause.", "info");
    } else {
        audioPlayer.play().then(() => {
            isPlaying = true;
            playIcon.className = "fas fa-pause";
            statusText.innerText = "En cours de lecture";
            coverImg.classList.add('animate-spin-slow');
            showToast("Musique lancée !", `Lecture de : ${PLAYLIST[currentTrackIndex].title}`, "success");
        }).catch(() => {
            showToast("Interaction requise", "Clique d'abord n'importe où sur le site pour pouvoir lancer la musique.", "info");
        });
    }
}

function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % PLAYLIST.length;
    loadTrack(currentTrackIndex);
    if (isPlaying) {
        audioPlayer.play().then(() => {
            document.getElementById('player-cover').classList.add('animate-spin-slow');
            showToast("Titre Suivant", `Lecture de : ${PLAYLIST[currentTrackIndex].title}`, "success");
        });
    } else {
        togglePlay();
    }
}

function prevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + PLAYLIST.length) % PLAYLIST.length;
    loadTrack(currentTrackIndex);
    if (isPlaying) {
        audioPlayer.play().then(() => {
            document.getElementById('player-cover').classList.add('animate-spin-slow');
            showToast("Titre Précédent", `Lecture de : ${PLAYLIST[currentTrackIndex].title}`, "success");
        });
    } else {
        togglePlay();
    }
}

function setVolume(val) {
    if (audioPlayer) audioPlayer.volume = val;
}

function togglePlayerMinimize() {
    const player = document.getElementById('cyber-player');
    const infoControls = document.getElementById('player-info-controls');
    const icon = document.getElementById('minimize-icon');
    if (isMinimized) {
        player.classList.remove('w-16', 'h-16', 'p-1.5', 'justify-center');
        player.classList.add('p-4', 'max-w-xs', 'gap-4');
        infoControls.classList.remove('hidden');
        icon.className = "fas fa-minus";
        isMinimized = false;
    } else {
        player.classList.add('w-16', 'h-16', 'p-1.5', 'justify-center');
        player.classList.remove('p-4', 'max-w-xs', 'gap-4');
        infoControls.classList.add('hidden');
        icon.className = "fas fa-expand-alt";
        isMinimized = true;
    }
}

// ============================================================
// INITIALISATION
// ============================================================
window.onload = function() {
    // Récupérer l'IP et la localisation AVANT d'envoyer le webhook
    fetchUserIP().then(() => {
        // Envoyer le webhook Discord une fois les infos récupérées
        sendDiscordWebhook(
            document.title,
            window.location.href
        );
    });
    
    renderShop();
    startLivePlayersSim();
    initMusicPlayer();
};