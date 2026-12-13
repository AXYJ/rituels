// Texte des règles. RULES_SUMMARY : résumé de l'accueil (RulesSection.tsx), qui renvoie vers /regles.
// Le reste : texte complet de la modale en jeu (RulesModal.tsx). La page /regles a son propre texte.

export const RULES_SUMMARY = [
  "Rituels est un jeu de cartes expérimental pour 2 à 4 joueurs : le premier à atteindre le quota de graines remporte la partie.",
  "Chaque carte combine un symbole, qui vaut entre -1 et 3 graines, et une couleur, qui a un pouvoir : inversion, gel, répétition ou neutre.",
  "Le piège : ces valeurs et ces pouvoirs sont tirés au hasard à chaque partie. À vous de les deviner en jouant.",
];

export const RULES_PARAGRAPHS = [
  "Rituels est un jeu de cartes expérimental pour 2 à 4 joueurs où le but est d'être le premier joueur à atteindre le quota de graines fixé à l'avance.",
  "Pour gagner des graines, vous disposerez à tout moment de 3 cartes.",
  "Chaque carte est une combinaison de deux éléments : un symbole et une couleur.",
  "Chaque symbole a une valeur différente entre -1 et 3.",
  "Chaque couleur a un pouvoir qui influence le cours du jeu : inversion, gel, répétition et neutre.",
];

export const RULES_EFFECTS = [
  "L'inversion inverse la valeur de la carte jouée. Si le symbole vaut 2, alors la carte vaudra -2.",
  "Le gel empêche le joueur suivant de gagner des graines. Qu'importe ce que le joueur suivant joue, il ne gagnera ni ne perdra de points.",
  'La répétition répète le pouvoir de la carte précédemment jouée. Si la carte précédente avait le pouvoir "gel", cette carte aura aussi l\'effet "gel".',
  "Neutre n'a aucun effet mais est présent deux fois.",
];

export const RULES_FOOTER_PARAGRAPHS = [
  "Les valeurs des symboles et les pouvoirs des couleurs sont répartis aléatoirement à chaque partie.",
  "À votre tour, vous devez soit jouer une carte de votre main, soit remélanger votre main.",
  "Remélanger remplace vos 3 cartes par 3 nouvelles. Vous ne gagnez aucune graine et le pouvoir en cours, comme le gel, ne s'applique pas au joueur suivant.",
  "Le joueur dont le score atteint ou dépasse le quota défini en premier remporte la partie.",
  "Pour vous aider, vous avez à votre disposition un bloc-notes où vous pouvez noter vos hypothèses ainsi qu'une messagerie qui recense toutes les cartes qui ont été jouées.",
];
