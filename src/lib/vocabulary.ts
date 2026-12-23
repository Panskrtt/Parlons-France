import rawVocabulary from "@/lib/vocabulary-10k.json";

export type DrillCategory =
  | "Greetings"
  | "Numbers"
  | "Family"
  | "Food & drink"
  | "Travel"
  | "Home"
  | "Nouns"
  | "Verbs"
  | "Adjectives"
  | "Adverbs"
  | "Time"
  | "School & work"
  | "Everyday words"
  | "Daily life";

export type DrillWord = {
  fr: string;
  id: string;
  category: DrillCategory;
  exampleFr: string;
  exampleEn: string;
};

type CompactEntry = [string, string, string];

type Example = { exampleFr: string; exampleEn: string };

const contextualExamples: Record<string, Example> = {
  capture: {
    exampleFr: "La police a réussi la capture du voleur.",
    exampleEn: "The police managed to capture the thief.",
  },
  attraper: {
    exampleFr: "Le chat essaie d'attraper la souris.",
    exampleEn: "The cat is trying to catch the mouse.",
  },
  capturer: {
    exampleFr: "Les soldats veulent capturer l'ennemi.",
    exampleEn: "The soldiers want to capture the enemy.",
  },
  capter: {
    exampleFr: "Cette antenne capte le signal.",
    exampleEn: "This antenna picks up the signal.",
  },
  conquérir: {
    exampleFr: "L'armée veut conquérir le territoire.",
    exampleEn: "The army wants to conquer the territory.",
  },
  être: {
    exampleFr: "Je suis prêt pour l'examen.",
    exampleEn: "I'm ready for the exam.",
  },
  avoir: {
    exampleFr: "J'ai deux frères et une sœur.",
    exampleEn: "I have two brothers and one sister.",
  },
  faire: {
    exampleFr: "Nous faisons un gâteau pour l'anniversaire de Paul.",
    exampleEn: "We're making a cake for Paul's birthday.",
  },
  aller: {
    exampleFr: "Je vais au marché à pied.",
    exampleEn: "I'm walking to the market.",
  },
  venir: {
    exampleFr: "Tu viens dîner chez nous ce soir ?",
    exampleEn: "Are you coming to dinner at our place tonight?",
  },
  prendre: {
    exampleFr: "Je prends le train à huit heures.",
    exampleEn: "I'm taking the train at eight o'clock.",
  },
  mettre: {
    exampleFr: "Elle met son manteau avant de sortir.",
    exampleEn: "She puts on her coat before going out.",
  },
  dire: {
    exampleFr: "Il dit bonjour à sa voisine.",
    exampleEn: "He says hello to his neighbour.",
  },
  voir: {
    exampleFr: "Je vois la tour depuis ma fenêtre.",
    exampleEn: "I can see the tower from my window.",
  },
  savoir: {
    exampleFr: "Tu sais où se trouve la gare ?",
    exampleEn: "Do you know where the train station is?",
  },
  vouloir: {
    exampleFr: "Elle veut apprendre le français.",
    exampleEn: "She wants to learn French.",
  },
  pouvoir: {
    exampleFr: "Nous pouvons partir maintenant.",
    exampleEn: "We can leave now.",
  },
  devoir: {
    exampleFr: "Je dois finir mes devoirs avant le dîner.",
    exampleEn: "I have to finish my homework before dinner.",
  },
  parler: {
    exampleFr: "Je parle français avec ma collègue.",
    exampleEn: "I speak French with my colleague.",
  },
  manger: {
    exampleFr: "Nous mangeons au restaurant ce soir.",
    exampleEn: "We're eating at the restaurant tonight.",
  },
  boire: {
    exampleFr: "Je bois un verre d'eau après le sport.",
    exampleEn: "I drink a glass of water after exercising.",
  },
  derrière: {
    exampleFr: "Le café est derrière la gare.",
    exampleEn: "The café is behind the train station.",
  },
  dessus: {
    exampleFr: "Le livre est posé dessus.",
    exampleEn: "The book is placed on top.",
  },
  presque: {
    exampleFr: "J'ai presque fini mes devoirs.",
    exampleEn: "I've almost finished my homework.",
  },
  longtemps: {
    exampleFr: "Nous avons attendu longtemps le bus.",
    exampleEn: "We waited a long time for the bus.",
  },
  partout: {
    exampleFr: "Il y a des fleurs partout dans le jardin.",
    exampleEn: "There are flowers everywhere in the garden.",
  },
  vraiment: {
    exampleFr: "Ce restaurant est vraiment bon.",
    exampleEn: "This restaurant is really good.",
  },
  aussi: {
    exampleFr: "J'aime aussi le café.",
    exampleEn: "I like coffee too.",
  },
  seulement: {
    exampleFr: "Il me reste seulement cinq minutes.",
    exampleEn: "I only have five minutes left.",
  },
  toujours: {
    exampleFr: "Elle arrive toujours à l'heure.",
    exampleEn: "She always arrives on time.",
  },
  souvent: {
    exampleFr: "Nous allons souvent au marché.",
    exampleEn: "We often go to the market.",
  },
  parfois: {
    exampleFr: "Je cuisine parfois le dimanche.",
    exampleEn: "I sometimes cook on Sundays.",
  },
  rarement: {
    exampleFr: "Il prend rarement le bus.",
    exampleEn: "He rarely takes the bus.",
  },
  jamais: {
    exampleFr: "Je ne prends jamais le métro.",
    exampleEn: "I never take the subway.",
  },
  maintenant: {
    exampleFr: "Nous partons maintenant.",
    exampleEn: "We're leaving now.",
  },
  bientôt: {
    exampleFr: "Le train arrive bientôt.",
    exampleEn: "The train will arrive soon.",
  },
  "aujourd'hui": {
    exampleFr: "Je travaille aujourd'hui.",
    exampleEn: "I'm working today.",
  },
  hier: {
    exampleFr: "Hier, nous avons visité le musée.",
    exampleEn: "Yesterday, we visited the museum.",
  },
  demain: {
    exampleFr: "Demain, je vais au marché.",
    exampleEn: "Tomorrow, I'm going to the market.",
  },
  ici: {
    exampleFr: "Attends-moi ici, s'il te plaît.",
    exampleEn: "Wait for me here, please.",
  },
  là: {
    exampleFr: "Pose ton sac là.",
    exampleEn: "Put your bag there.",
  },
  dedans: {
    exampleFr: "Le chat est dedans.",
    exampleEn: "The cat is inside.",
  },
  dehors: {
    exampleFr: "Les enfants jouent dehors.",
    exampleEn: "The children are playing outside.",
  },
  vite: {
    exampleFr: "Il marche vite pour attraper le bus.",
    exampleEn: "He's walking quickly to catch the bus.",
  },
  lentement: {
    exampleFr: "Elle parle lentement pour m'aider.",
    exampleEn: "She speaks slowly to help me.",
  },
  bien: {
    exampleFr: "Elle chante bien.",
    exampleEn: "She sings well.",
  },
  mal: {
    exampleFr: "Il a mal dormi cette nuit.",
    exampleEn: "He slept badly last night.",
  },
  "zéro": {
    exampleFr: "Il y a zéro erreur dans cet exercice.",
    exampleEn: "There are zero mistakes in this exercise.",
  },
  un: {
    exampleFr: "J'ai un frère et deux sœurs.",
    exampleEn: "I have one brother and two sisters.",
  },
  deux: {
    exampleFr: "J'ai deux billets pour le concert.",
    exampleEn: "I have two tickets for the concert.",
  },
  trois: {
    exampleFr: "Le train part dans trois minutes.",
    exampleEn: "The train leaves in three minutes.",
  },
  premier: {
    exampleFr: "C'est mon premier cours de français.",
    exampleEn: "It's my first French class.",
  },
  deuxième: {
    exampleFr: "La deuxième question est plus facile.",
    exampleEn: "The second question is easier.",
  },
  troisième: {
    exampleFr: "Il habite au troisième étage.",
    exampleEn: "He lives on the third floor.",
  },
  beaucoup: {
    exampleFr: "Il y a beaucoup de monde au marché.",
    exampleEn: "There are a lot of people at the market.",
  },
  peu: {
    exampleFr: "Il reste peu de pain pour le dîner.",
    exampleEn: "There is little bread left for dinner.",
  },
  plus: {
    exampleFr: "Je voudrais plus de temps pour étudier.",
    exampleEn: "I would like more time to study.",
  },
  moins: {
    exampleFr: "Je mets moins de sucre dans mon café.",
    exampleEn: "I put less sugar in my coffee.",
  },
  combien: {
    exampleFr: "Combien de billets faut-il acheter ?",
    exampleEn: "How many tickets do we need to buy?",
  },
  tout: {
    exampleFr: "J'ai tout préparé pour le voyage.",
    exampleEn: "I've prepared everything for the trip.",
  },
  tous: {
    exampleFr: "Tous mes amis viennent dîner ce soir.",
    exampleEn: "All my friends are coming for dinner tonight.",
  },
  chaque: {
    exampleFr: "Chaque élève a un livre sur la table.",
    exampleEn: "Each student has a book on the table.",
  },
  aucun: {
    exampleFr: "Aucun bus ne passe après minuit.",
    exampleEn: "No buses run after midnight.",
  },
  plusieurs: {
    exampleFr: "J'ai plusieurs livres à lire ce week-end.",
    exampleEn: "I have several books to read this weekend.",
  },
  "une fois": {
    exampleFr: "Je suis déjà allé à Paris une fois.",
    exampleEn: "I've been to Paris once.",
  },
  autant: {
    exampleFr: "J'ai autant de travail que toi.",
    exampleEn: "I have as much work as you do.",
  },
  pour: {
    exampleFr: "Ce cadeau est pour toi.",
    exampleEn: "This gift is for you.",
  },
  contre: {
    exampleFr: "Le vélo est appuyé contre le mur.",
    exampleEn: "The bicycle is leaning against the wall.",
  },
  ou: {
    exampleFr: "Tu préfères le thé ou le café ?",
    exampleEn: "Do you prefer tea or coffee?",
  },
  vers: {
    exampleFr: "Le train arrive vers midi.",
    exampleEn: "The train arrives around noon.",
  },
  par: {
    exampleFr: "Nous passons par le parc pour rentrer.",
    exampleEn: "We're going through the park on our way home.",
  },
  comme: {
    exampleFr: "Elle travaille comme infirmière à Lyon.",
    exampleEn: "She works as a nurse in Lyon.",
  },
  même: {
    exampleFr: "Nous avons choisi le même restaurant.",
    exampleEn: "We chose the same restaurant.",
  },
  possible: {
    exampleFr: "Est-ce qu'une réservation est possible pour ce soir ?",
    exampleEn: "Is it possible to make a reservation for tonight?",
  },
  différent: {
    exampleFr: "Ce quartier est différent de celui où j'habite.",
    exampleEn: "This neighborhood is different from the one where I live.",
  },
  pareil: {
    exampleFr: "Nous avons le même sac : il est pareil au mien.",
    exampleEn: "We have the same bag: it looks like mine.",
  },
  vrai: {
    exampleFr: "C'est vrai, le musée ferme à six heures.",
    exampleEn: "That's true; the museum closes at six.",
  },
  faux: {
    exampleFr: "Cette réponse est fausse.",
    exampleEn: "This answer is false.",
  },
  simple: {
    exampleFr: "La recette est simple et rapide.",
    exampleEn: "The recipe is simple and quick.",
  },
  utile: {
    exampleFr: "Cette carte est utile pour trouver la gare.",
    exampleEn: "This map is useful for finding the train station.",
  },
  inutile: {
    exampleFr: "Ce ticket est inutile : l'entrée est gratuite.",
    exampleEn: "This ticket is unnecessary; admission is free.",
  },
  proche: {
    exampleFr: "La pharmacie est proche de la station de métro.",
    exampleEn: "The pharmacy is close to the metro station.",
  },
  quoi: {
    exampleFr: "Tu veux quoi au petit-déjeuner ?",
    exampleEn: "What would you like for breakfast?",
  },
  quel: {
    exampleFr: "Quel livre veux-tu lire ?",
    exampleEn: "Which book do you want to read?",
  },
  quelle: {
    exampleFr: "Quelle heure est-il ?",
    exampleEn: "What time is it?",
  },
  quels: {
    exampleFr: "Quels films veux-tu voir ?",
    exampleEn: "Which movies do you want to see?",
  },
  quelles: {
    exampleFr: "Quelles chaussures préfères-tu ?",
    exampleEn: "Which shoes do you prefer?",
  },
  "un autre": {
    exampleFr: "Je prends un autre café, s'il vous plaît.",
    exampleEn: "I'll have another coffee, please.",
  },
  déjà: {
    exampleFr: "Tu as déjà visité Paris ?",
    exampleEn: "Have you visited Paris yet?",
  },
  encore: {
    exampleFr: "Tu veux encore du café ?",
    exampleEn: "Would you like some more coffee?",
  },
  assez: {
    exampleFr: "Il fait assez chaud pour aller à la plage.",
    exampleEn: "It's warm enough to go to the beach.",
  },
  très: {
    exampleFr: "Le train est très en retard.",
    exampleEn: "The train is very late.",
  },
  trop: {
    exampleFr: "Il y a trop de monde dans le métro.",
    exampleEn: "There are too many people on the subway.",
  },
  rien: {
    exampleFr: "Je n'ai rien dans mon sac.",
    exampleEn: "I have nothing in my bag.",
  },
  "quelqu'un": {
    exampleFr: "Quelqu'un attend devant la porte.",
    exampleEn: "Someone is waiting by the door.",
  },
  personne: {
    exampleFr: "Il n'y a personne dans le café.",
    exampleEn: "There is no one in the café.",
  },
  quelques: {
    exampleFr: "J'ai quelques minutes avant le départ.",
    exampleEn: "I have a few minutes before departure.",
  },
  nombreux: {
    exampleFr: "De nombreux touristes visitent le musée.",
    exampleEn: "Many tourists visit the museum.",
  },
  tellement: {
    exampleFr: "Il y a tellement de monde au concert !",
    exampleEn: "There are so many people at the concert!",
  },
  ainsi: {
    exampleFr: "Elle a ainsi trouvé la solution.",
    exampleEn: "That is how she found the solution.",
  },
  pourtant: {
    exampleFr: "Il pleut, pourtant nous sortons.",
    exampleEn: "It's raining; nevertheless, we're going out.",
  },
  avec: {
    exampleFr: "Je vais au marché avec mon frère.",
    exampleEn: "I'm going to the market with my brother.",
  },
  sans: {
    exampleFr: "Je bois mon café sans sucre.",
    exampleEn: "I drink my coffee without sugar.",
  },
  chez: {
    exampleFr: "Nous dînons chez nos amis ce soir.",
    exampleEn: "We're having dinner at our friends' place tonight.",
  },
  dans: {
    exampleFr: "Mes clés sont dans mon sac.",
    exampleEn: "My keys are in my bag.",
  },
  sur: {
    exampleFr: "Le livre est sur la table.",
    exampleEn: "The book is on the table.",
  },
  sous: {
    exampleFr: "Le chat dort sous la chaise.",
    exampleEn: "The cat is sleeping under the chair.",
  },
  entre: {
    exampleFr: "La boulangerie est entre la banque et le café.",
    exampleEn: "The bakery is between the bank and the café.",
  },
  depuis: {
    exampleFr: "J'habite ici depuis deux ans.",
    exampleEn: "I've lived here for two years.",
  },
  mais: {
    exampleFr: "Je veux sortir, mais il pleut.",
    exampleEn: "I want to go out, but it's raining.",
  },
  donc: {
    exampleFr: "Il pleut, donc nous restons à la maison.",
    exampleEn: "It's raining, so we're staying home.",
  },
  alors: {
    exampleFr: "Tu as fini ? Alors, on part !",
    exampleEn: "Are you done? Then let's go!",
  },
  pourquoi: {
    exampleFr: "Pourquoi apprends-tu le français ?",
    exampleEn: "Why are you learning French?",
  },
  qui: {
    exampleFr: "Qui parle dans la classe ?",
    exampleEn: "Who is speaking in the classroom?",
  },
  où: {
    exampleFr: "Où est la gare ?",
    exampleEn: "Where is the train station?",
  },
  quand: {
    exampleFr: "Quand part le prochain train ?",
    exampleEn: "When does the next train leave?",
  },
  comment: {
    exampleFr: "Comment tu t'appelles ?",
    exampleEn: "What is your name?",
  },
  bonjour: {
    exampleFr: "Bonjour, madame. Vous avez réservé une table ?",
    exampleEn: "Good morning, ma'am. Have you booked a table?",
  },
  bonsoir: {
    exampleFr: "Bonsoir, monsieur. Votre table est prête.",
    exampleEn: "Good evening, sir. Your table is ready.",
  },
  salut: {
    exampleFr: "Salut, tu viens prendre un café avec nous ?",
    exampleEn: "Hi, are you coming to have coffee with us?",
  },
  "bonne nuit": {
    exampleFr: "Bonne nuit, à demain matin !",
    exampleEn: "Good night; see you tomorrow morning!",
  },
  "au revoir": {
    exampleFr: "Au revoir, et merci pour votre aide.",
    exampleEn: "Goodbye, and thank you for your help.",
  },
  "à bientôt": {
    exampleFr: "À bientôt, on se retrouve samedi.",
    exampleEn: "See you soon; we'll meet again on Saturday.",
  },
  "à demain": {
    exampleFr: "À demain devant l'école.",
    exampleEn: "See you tomorrow in front of the school.",
  },
  "à plus": {
    exampleFr: "À plus, je t'envoie l'adresse par message.",
    exampleEn: "See you later; I'll text you the address.",
  },
  ciao: {
    exampleFr: "Ciao, à la semaine prochaine !",
    exampleEn: "Bye, see you next week!",
  },
  merci: {
    exampleFr: "Merci pour le café, c'était délicieux.",
    exampleEn: "Thank you for the coffee; it was delicious.",
  },
  "merci beaucoup": {
    exampleFr: "Merci beaucoup pour votre aide.",
    exampleEn: "Thank you very much for your help.",
  },
  "de rien": {
    exampleFr: "— Merci pour le repas ! — De rien, avec plaisir.",
    exampleEn: "— Thanks for the meal! — You're welcome; my pleasure.",
  },
  "excusez-moi": {
    exampleFr: "Excusez-moi, où se trouve la gare ?",
    exampleEn: "Excuse me, where is the train station?",
  },
  désolé: {
    exampleFr: "Désolé, j'ai raté le bus.",
    exampleEn: "Sorry, I missed the bus.",
  },
  désolée: {
    exampleFr: "Désolée, je suis arrivée en retard.",
    exampleEn: "Sorry, I arrived late.",
  },
  "comment allez-vous": {
    exampleFr: "Bonjour, madame. Comment allez-vous aujourd'hui ?",
    exampleEn: "Good morning, ma'am. How are you today?",
  },
  "très bien": {
    exampleFr: "— Ça va ? — Très bien, merci.",
    exampleEn: "— How are you? — Very well, thank you.",
  },
  "pas mal": {
    exampleFr: "— Ton nouveau travail, ça va ? — Pas mal !",
    exampleEn: "— How's your new job? — Not bad!",
  },
  "et toi": {
    exampleFr: "Moi, je vais bien. Et toi ?",
    exampleEn: "I'm doing well. And you?",
  },
  enchanté: {
    exampleFr: "Je m'appelle Luc. — Enchanté, Luc.",
    exampleEn: "My name is Luc. — Nice to meet you, Luc.",
  },
  enchantée: {
    exampleFr: "Je m'appelle Amélie. — Enchantée, Amélie.",
    exampleEn: "My name is Amélie. — Nice to meet you, Amélie.",
  },
  bienvenue: {
    exampleFr: "Bienvenue à Paris ! Votre hôtel est juste ici.",
    exampleEn: "Welcome to Paris! Your hotel is right here.",
  },
  félicitations: {
    exampleFr: "Félicitations pour ton nouvel emploi !",
    exampleEn: "Congratulations on your new job!",
  },
  "bonne chance": {
    exampleFr: "Bonne chance pour ton examen demain.",
    exampleEn: "Good luck on your exam tomorrow.",
  },
  "joyeux anniversaire": {
    exampleFr: "Joyeux anniversaire ! J'ai apporté un gâteau.",
    exampleEn: "Happy birthday! I brought a cake.",
  },
  "bon appétit": {
    exampleFr: "Le dîner est servi : bon appétit !",
    exampleEn: "Dinner is served; enjoy your meal!",
  },
  "bonne journée": {
    exampleFr: "Merci pour votre visite et bonne journée !",
    exampleEn: "Thank you for visiting, and have a nice day!",
  },
  "bon voyage": {
    exampleFr: "Bon voyage ! Le train part dans dix minutes.",
    exampleEn: "Have a good trip! The train leaves in ten minutes.",
  },
  pardon: {
    exampleFr: "Pardon, je peux passer ?",
    exampleEn: "Pardon me, may I get through?",
  },
  bravo: {
    exampleFr: "Bravo, tu as réussi ton examen !",
    exampleEn: "Well done, you passed your exam!",
  },
  "bien sûr": {
    exampleFr: "Tu peux m'aider ? — Bien sûr !",
    exampleEn: "Can you help me? — Of course!",
  },
  bienvenu: {
    exampleFr: "Tu es le bienvenu chez nous ce soir.",
    exampleEn: "You're welcome at our place tonight.",
  },
  heureux: {
    exampleFr: "Je suis heureux de te revoir.",
    exampleEn: "I'm happy to see you again.",
  },
  sympa: {
    exampleFr: "Ta nouvelle collègue est vraiment sympa.",
    exampleEn: "Your new colleague is really nice.",
  },
  oh: {
    exampleFr: "Oh, j'ai oublié mon billet de train !",
    exampleEn: "Oh, I forgot my train ticket!",
  },
  ouais: {
    exampleFr: "Ouais, je viens avec toi au marché.",
    exampleEn: "Yeah, I'm coming to the market with you.",
  },
  eh: {
    exampleFr: "Eh, attends-moi devant la gare !",
    exampleEn: "Hey, wait for me in front of the station!",
  },
  ah: {
    exampleFr: "Ah, je comprends maintenant.",
    exampleEn: "Ah, I understand now.",
  },
  hé: {
    exampleFr: "Hé, tu as oublié tes clés !",
    exampleEn: "Hey, you forgot your keys!",
  },
  hein: {
    exampleFr: "Tu viens avec nous, hein ?",
    exampleEn: "You're coming with us, right?",
  },
  tiens: {
    exampleFr: "Tiens, prends ce livre pour le voyage.",
    exampleEn: "Here, take this book for the trip.",
  },
  euh: {
    exampleFr: "Euh, je ne sais pas où est la rue.",
    exampleEn: "Um, I don't know where the street is.",
  },
  voyons: {
    exampleFr: "Voyons, regarde l'heure : le train part bientôt.",
    exampleEn: "Come on, look at the time: the train leaves soon.",
  },
  okay: {
    exampleFr: "Okay, on se retrouve devant le cinéma à huit heures.",
    exampleEn: "Okay, let's meet in front of the cinema at eight.",
  },
  allô: {
    exampleFr: "Allô ? Vous m'entendez au téléphone ?",
    exampleEn: "Hello? Can you hear me on the phone?",
  },
  hum: {
    exampleFr: "Hum, ce gâteau au chocolat est délicieux.",
    exampleEn: "Mmm, this chocolate cake is delicious.",
  },
  stop: {
    exampleFr: "Stop ! Le feu est rouge.",
    exampleEn: "Stop! The light is red.",
  },
  adieu: {
    exampleFr: "Adieu, mon vieil ami. Prends soin de toi.",
    exampleEn: "Farewell, my old friend. Take care.",
  },
  bye: {
    exampleFr: "Bye, à demain au bureau !",
    exampleEn: "Bye, see you tomorrow at the office!",
  },
  chut: {
    exampleFr: "Chut, le bébé dort dans la chambre.",
    exampleEn: "Shh, the baby is sleeping in the bedroom.",
  },
  ho: {
    exampleFr: "Ho ! Le cheval s'arrête devant la barrière.",
    exampleEn: "Whoa! The horse stops in front of the gate.",
  },
  pigé: {
    exampleFr: "J'ai pigé la consigne, je peux commencer.",
    exampleEn: "I got the instructions; I can start.",
  },
  bah: {
    exampleFr: "Bah, ce n'est pas grave, on prendra le prochain train.",
    exampleEn: "Oh well, it's okay; we'll take the next train.",
  },
  aïe: {
    exampleFr: "Aïe, je me suis cogné le pied contre la table.",
    exampleEn: "Ouch, I stubbed my toe on the table.",
  },
  zut: {
    exampleFr: "Zut, j'ai oublié mon parapluie à la maison.",
    exampleEn: "Darn, I forgot my umbrella at home.",
  },
  hélas: {
    exampleFr: "Hélas, le dernier train est déjà parti.",
    exampleEn: "Unfortunately, the last train has already left.",
  },
  hop: {
    exampleFr: "Hop, les courses sont dans le sac.",
    exampleEn: "There, the groceries are in the bag.",
  },
  hello: {
    exampleFr: "Hello, tu m'entends au téléphone ?",
    exampleEn: "Hello, can you hear me on the phone?",
  },
  boum: {
    exampleFr: "Le ballon tombe par terre : boum !",
    exampleEn: "The ball hits the ground with a thud!",
  },
  bang: {
    exampleFr: "Un bang retentit quand le feu d'artifice éclate.",
    exampleEn: "A bang rings out when the firework explodes.",
  },
  waouh: {
    exampleFr: "Waouh, la vue depuis la montagne est magnifique !",
    exampleEn: "Wow, the view from the mountain is magnificent!",
  },
  hourra: {
    exampleFr: "Hourra, notre équipe a gagné le match !",
    exampleEn: "Hooray, our team won the match!",
  },
  beurk: {
    exampleFr: "Beurk, je n'aime pas du tout les épinards.",
    exampleEn: "Yuck, I really don't like spinach.",
  },
  ouaip: {
    exampleFr: "Ouaip, j'arrive dans cinq minutes.",
    exampleEn: "Yep, I'll be there in five minutes.",
  },
  let: {
    exampleFr: "La balle touche le filet au service : let !",
    exampleEn: "The ball hits the net on the serve: let!",
  },
  ouf: {
    exampleFr: "Ouf, le bus est encore à l'arrêt.",
    exampleEn: "Phew, the bus is still at the stop.",
  },
  oups: {
    exampleFr: "Oups, j'ai renversé mon café sur la table.",
    exampleEn: "Oops, I spilled my coffee on the table.",
  },
  ouh: {
    exampleFr: "Ouh, l'eau de la mer est froide aujourd'hui.",
    exampleEn: "Ooh, the sea water is cold today.",
  },
  ohé: {
    exampleFr: "Ohé, il y a quelqu'un dans la maison ?",
    exampleEn: "Hello, is anyone in the house?",
  },
  holà: {
    exampleFr: "Holà, attention à la marche en descendant du train !",
    exampleEn: "Whoa, watch your step when getting off the train!",
  },
  miam: {
    exampleFr: "Miam, ce gâteau aux pommes sent bon.",
    exampleEn: "Yum, this apple cake smells delicious.",
  },
  alléluia: {
    exampleFr: "Alléluia, nous avons enfin trouvé l'hôtel !",
    exampleEn: "Hallelujah, we finally found the hotel!",
  },
  tac: {
    exampleFr: "L'horloge fait tac, tac dans le silence.",
    exampleEn: "The clock goes tick-tock in the silence.",
  },
  ouste: {
    exampleFr: "Ouste, le chien sort du jardin !",
    exampleEn: "Shoo, the dog is out of the garden!",
  },
  beuh: {
    exampleFr: "Dans le livre, la vache fait « beuh ».",
    exampleEn: "In the book, the cow says “moo.”",
  },
  hue: {
    exampleFr: "Hue ! Le cheval avance sur le chemin.",
    exampleEn: "Giddy up! The horse moves along the path.",
  },
  youpi: {
    exampleFr: "Youpi, ce sont les vacances !",
    exampleEn: "Yippee, it's vacation time!",
  },
  bof: {
    exampleFr: "Tu as aimé le film ? — Bof, je préfère les comédies.",
    exampleEn: "Did you like the movie? — Meh, I prefer comedies.",
  },
  paf: {
    exampleFr: "Le ballon tombe par terre : paf !",
    exampleEn: "The ball hits the ground with a thump!",
  },
  ouch: {
    exampleFr: "Ouch, je me suis brûlé le doigt en cuisinant.",
    exampleEn: "Ouch, I burned my finger while cooking.",
  },
  miaou: {
    exampleFr: "Le chat fait miaou quand il veut manger.",
    exampleEn: "The cat meows when it wants to eat.",
  },
  calmos: {
    exampleFr: "Calmos, on a le temps d'attraper le prochain bus.",
    exampleEn: "Take it easy; we have time to catch the next bus.",
  },
  dring: {
    exampleFr: "Le réveil sonne : dring, il est sept heures.",
    exampleEn: "The alarm rings: it's seven o'clock.",
  },
  pff: {
    exampleFr: "Pff, le train a encore du retard.",
    exampleEn: "Ugh, the train is delayed again.",
  },
  ouille: {
    exampleFr: "Ouille, je me suis brûlé la main.",
    exampleEn: "Ow, I burned my hand.",
  },
  lol: {
    exampleFr: "Il a écrit « lol » à la fin de son message.",
    exampleEn: "He wrote “lol” at the end of his message.",
  },
  mouais: {
    exampleFr: "Tu as aimé le film ? — Mouais, il était moyen.",
    exampleEn: "Did you like the movie? — Eh, it was so-so.",
  },
  abracadabra: {
    exampleFr: "Abracadabra ! Le lapin apparaît dans le chapeau.",
    exampleEn: "Abracadabra! The rabbit appears in the hat.",
  },
  sapristi: {
    exampleFr: "Sapristi, j'ai encore oublié mes clés !",
    exampleEn: "Goodness, I've forgotten my keys again!",
  },
  motus: {
    exampleFr: "Motus, c'est une surprise pour son anniversaire.",
    exampleEn: "Mum's the word; it's a birthday surprise.",
  },
  tralala: {
    exampleFr: "Elle marche en chantant « tralala » dans la rue.",
    exampleEn: "She walks down the street singing “tra-la-la.”",
  },
  fichtre: {
    exampleFr: "Fichtre, il est déjà tard !",
    exampleEn: "Goodness, it's already late!",
  },
  bouh: {
    exampleFr: "Bouh ! Tu m'as fait peur derrière la porte.",
    exampleEn: "Boo! You scared me behind the door.",
  },
  de: {
    exampleFr: "Le livre de Marie est sur la table.",
    exampleEn: "Marie's book is on the table.",
  },
  que: {
    exampleFr: "Je pense que tu as raison.",
    exampleEn: "I think that you're right.",
  },
  tu: {
    exampleFr: "Tu viens au cinéma avec nous ?",
    exampleEn: "Are you coming to the cinema with us?",
  },
  vous: {
    exampleFr: "Vous parlez français ?",
    exampleEn: "Do you speak French?",
  },
  et: {
    exampleFr: "Paul et Marie prennent le train.",
    exampleEn: "Paul and Marie are taking the train.",
  },
  il: {
    exampleFr: "Il travaille à Lyon.",
    exampleEn: "He works in Lyon.",
  },
  en: {
    exampleFr: "Je vais en France cet été.",
    exampleEn: "I'm going to France this summer.",
  },
  on: {
    exampleFr: "On prend le bus ou le métro ?",
    exampleEn: "Shall we take the bus or the subway?",
  },
  ça: {
    exampleFr: "Ça va bien, merci.",
    exampleEn: "I'm doing well, thanks.",
  },
  ce: {
    exampleFr: "Ce livre est intéressant.",
    exampleEn: "This book is interesting.",
  },
  iel: {
    exampleFr: "Iel habite à Marseille et travaille à distance.",
    exampleEn: "They live in Marseille and work remotely.",
  },
  iels: {
    exampleFr: "Iels arrivent à huit heures pour le cours.",
    exampleEn: "They arrive at eight o'clock for class.",
  },
  nous: {
    exampleFr: "Nous prenons le train demain matin.",
    exampleEn: "We're taking the train tomorrow morning.",
  },
  elle: {
    exampleFr: "Elle aime écouter de la musique française.",
    exampleEn: "She likes listening to French music.",
  },
  me: {
    exampleFr: "Tu me téléphones après le cours ?",
    exampleEn: "Will you call me after class?",
  },
  si: {
    exampleFr: "Si tu veux, nous pouvons partir maintenant.",
    exampleEn: "If you like, we can leave now.",
  },
  mon: {
    exampleFr: "Mon frère habite près de la gare.",
    exampleEn: "My brother lives near the train station.",
  },
  ma: {
    exampleFr: "Ma sœur habite près de la gare.",
    exampleEn: "My sister lives near the train station.",
  },
  te: {
    exampleFr: "Je te vois demain matin.",
    exampleEn: "I'll see you tomorrow morning.",
  },
  moi: {
    exampleFr: "Moi, je préfère le thé au café.",
    exampleEn: "I prefer tea to coffee.",
  },
  ils: {
    exampleFr: "Ils vont au cinéma après le dîner.",
    exampleEn: "They're going to the cinema after dinner.",
  },
  se: {
    exampleFr: "Elle se prépare pour le travail.",
    exampleEn: "She's getting ready for work.",
  },
  toi: {
    exampleFr: "Et toi, tu viens avec nous ?",
    exampleEn: "And you, are you coming with us?",
  },
  lui: {
    exampleFr: "Je lui parle après le cours.",
    exampleEn: "I'll talk to him after class.",
  },
  votre: {
    exampleFr: "Votre train part à neuf heures.",
    exampleEn: "Your train leaves at nine o'clock.",
  },
  ton: {
    exampleFr: "Ton café est prêt.",
    exampleEn: "Your coffee is ready.",
  },
  sa: {
    exampleFr: "Sa sœur habite à Lille.",
    exampleEn: "His sister lives in Lille.",
  },
  ta: {
    exampleFr: "Ta table est près de la fenêtre.",
    exampleEn: "Your table is near the window.",
  },
  tes: {
    exampleFr: "Tes amis arrivent ce soir.",
    exampleEn: "Your friends are arriving tonight.",
  },
  quelque: {
    exampleFr: "Quelque chose m'inquiète depuis ce matin.",
    exampleEn: "Something has been worrying me since this morning.",
  },
  notre: {
    exampleFr: "Notre appartement est près de la gare.",
    exampleEn: "Our apartment is near the train station.",
  },
  mes: {
    exampleFr: "Mes parents habitent à Lyon.",
    exampleEn: "My parents live in Lyon.",
  },
  vu: {
    exampleFr: "Vu la météo, nous prenons un taxi.",
    exampleEn: "Given the weather, we're taking a taxi.",
  },
  parce: {
    exampleFr: "Je reste à la maison parce qu'il pleut.",
    exampleEn: "I'm staying home because it's raining.",
  },
  ses: {
    exampleFr: "Ses enfants apprennent le français à l'école.",
    exampleEn: "His children are learning French at school.",
  },
  leur: {
    exampleFr: "Je leur envoie un message après le travail.",
    exampleEn: "I'll send them a message after work.",
  },
  soit: {
    exampleFr: "Soit tu prends le bus, soit tu viens à pied.",
    exampleEn: "Either you take the bus or you come on foot.",
  },
  cela: {
    exampleFr: "Cela me fait plaisir de te voir.",
    exampleEn: "I'm happy to see you.",
  },
  cet: {
    exampleFr: "Cet hôtel est près du centre-ville.",
    exampleEn: "This hotel is near the city center.",
  },
  circa: {
    exampleFr: "Ce manuscrit date de circa 1600.",
    exampleEn: "This manuscript dates from around 1600.",
  },
  elles: {
    exampleFr: "Elles vont au marché ensemble.",
    exampleEn: "They're going to the market together.",
  },
  car: {
    exampleFr: "Je rentre à pied, car il fait beau.",
    exampleEn: "I'm walking home because the weather is nice.",
  },
  eux: {
    exampleFr: "Je vais au cinéma avec eux.",
    exampleEn: "I'm going to the cinema with them.",
  },
  ni: {
    exampleFr: "Je ne bois ni café ni thé le soir.",
    exampleEn: "I drink neither coffee nor tea in the evening.",
  },
  dont: {
    exampleFr: "C'est le livre dont je t'ai parlé.",
    exampleEn: "That's the book I told you about.",
  },
  devant: {
    exampleFr: "Le bus s'arrête devant la gare.",
    exampleEn: "The bus stops in front of the station.",
  },
  celui: {
    exampleFr: "Je choisis celui qui est près de la fenêtre.",
    exampleEn: "I'll choose the one that's near the window.",
  },
  ceci: {
    exampleFr: "Ceci est mon billet pour le train.",
    exampleEn: "This is my train ticket.",
  },
  dès: {
    exampleFr: "Dès lundi, je commence un nouveau travail.",
    exampleEn: "Starting Monday, I begin a new job.",
  },
  fous: {
    exampleFr: "Ces supporters sont fous de football.",
    exampleEn: "These fans are crazy about football.",
  },
  sinon: {
    exampleFr: "Dépêche-toi, sinon tu vas rater le train.",
    exampleEn: "Hurry up, or you'll miss the train.",
  },
  selon: {
    exampleFr: "Selon la météo, il va pleuvoir cet après-midi.",
    exampleEn: "According to the forecast, it will rain this afternoon.",
  },
  chacun: {
    exampleFr: "Chacun apporte un plat pour le dîner.",
    exampleEn: "Everyone is bringing a dish for dinner.",
  },
  lequel: {
    exampleFr: "Le train dans lequel je voyage est confortable.",
    exampleEn: "The train I'm traveling on is comfortable.",
  },
  lorsque: {
    exampleFr: "Lorsque tu arrives, appelle-moi.",
    exampleEn: "Call me when you arrive.",
  },
  nul: {
    exampleFr: "Nul ne connaît la réponse à cette question.",
    exampleEn: "No one knows the answer to this question.",
  },
  durant: {
    exampleFr: "Durant les vacances, nous visitons la Bretagne.",
    exampleEn: "During the holidays, we're visiting Brittany.",
  },
  parmi: {
    exampleFr: "Parmi ces livres, lequel préfères-tu ?",
    exampleEn: "Which of these books do you prefer?",
  },
  puisque: {
    exampleFr: "Puisque tu es là, aide-moi à porter les sacs.",
    exampleEn: "Since you're here, help me carry the bags.",
  },
  afin: {
    exampleFr: "Je prends des notes afin de mieux comprendre.",
    exampleEn: "I'm taking notes in order to understand better.",
  },
  malgré: {
    exampleFr: "Malgré la pluie, nous allons au marché.",
    exampleEn: "Despite the rain, we're going to the market.",
  },
  quiconque: {
    exampleFr: "Quiconque souhaite participer peut s'inscrire.",
    exampleEn: "Anyone who wants to take part can sign up.",
  },
  concernant: {
    exampleFr: "Concernant le voyage, j'ai déjà réservé l'hôtel.",
    exampleEn: "Regarding the trip, I've already booked the hotel.",
  },
  soi: {
    exampleFr: "Il est important de prendre soin de soi.",
    exampleEn: "It's important to take care of yourself.",
  },
  tandis: {
    exampleFr: "Tandis que tu cuisines, je mets la table.",
    exampleEn: "While you cook, I'll set the table.",
  },
  jusque: {
    exampleFr: "Nous marchons jusque chez Paul.",
    exampleEn: "We're walking all the way to Paul's place.",
  },
  quoique: {
    exampleFr: "Quoique fatiguée, elle continue de travailler.",
    exampleEn: "Although tired, she keeps working.",
  },
  auquel: {
    exampleFr: "Le projet auquel je participe est intéressant.",
    exampleEn: "The project I'm taking part in is interesting.",
  },
  quelconque: {
    exampleFr: "Il cherche un emploi quelconque pour commencer.",
    exampleEn: "He's looking for any job to get started.",
  },
  lesquels: {
    exampleFr: "Les livres sur lesquels je travaille sont anciens.",
    exampleEn: "The books I'm working on are old.",
  },
  excepté: {
    exampleFr: "Tout le monde est venu, excepté Paul.",
    exampleEn: "Everyone came except Paul.",
  },
  via: {
    exampleFr: "Nous allons à l'aéroport via le centre-ville.",
    exampleEn: "We're going to the airport via the city center.",
  },
  autrui: {
    exampleFr: "Il faut respecter le travail d'autrui.",
    exampleEn: "We must respect other people's work.",
  },
  hormis: {
    exampleFr: "Tout est prêt, hormis les boissons.",
    exampleEn: "Everything is ready except the drinks.",
  },
  duquel: {
    exampleFr: "Le village près duquel j'habite est très calme.",
    exampleEn: "The village near which I live is very quiet.",
  },
  vs: {
    exampleFr: "Le match France vs Italie commence à vingt heures.",
    exampleEn: "The France vs. Italy match starts at eight p.m.",
  },
  temps: {
    exampleFr: "Je n'ai pas le temps d'attendre le prochain train.",
    exampleEn: "I don't have time to wait for the next train.",
  },
  chat: {
    exampleFr: "Le chat dort sur le canapé après le déjeuner.",
    exampleEn: "The cat sleeps on the sofa after lunch.",
  },
  service: {
    exampleFr: "Le service au restaurant est rapide et attentif.",
    exampleEn: "The service at the restaurant is quick and attentive.",
  },
  bague: {
    exampleFr: "Elle porte une bague en or à la main gauche.",
    exampleEn: "She wears a gold ring on her left hand.",
  },
  essence: {
    exampleFr: "L'essence du problème est simple à comprendre.",
    exampleEn: "The essence of the problem is easy to understand.",
  },
  retrait: {
    exampleFr: "Le retrait d'argent est possible à cette banque.",
    exampleEn: "You can withdraw money at this bank.",
  },
  royaume: {
    exampleFr: "Le royaume de France a une longue histoire.",
    exampleEn: "The kingdom of France has a long history.",
  },
  portefeuille: {
    exampleFr: "J'ai oublié mon portefeuille dans le taxi.",
    exampleEn: "I left my wallet in the taxi.",
  },
  rigole: {
    exampleFr: "L'eau de pluie coule dans la rigole.",
    exampleEn: "Rainwater runs through the channel.",
  },
  écrivain: {
    exampleFr: "L'écrivain signe son nouveau livre à la librairie.",
    exampleEn: "The writer is signing his new book at the bookstore.",
  },
  mordu: {
    exampleFr: "C'est un mordu de football : il regarde tous les matchs.",
    exampleEn: "He's a football fanatic; he watches every match.",
  },
  toc: {
    exampleFr: "J'ai entendu un toc à la porte.",
    exampleEn: "I heard a knock at the door.",
  },
  coiffure: {
    exampleFr: "Sa nouvelle coiffure lui va très bien.",
    exampleEn: "Her new hairstyle suits her very well.",
  },
  impasse: {
    exampleFr: "Les négociations sont dans une impasse.",
    exampleEn: "The negotiations have reached a deadlock.",
  },
  escorte: {
    exampleFr: "La personnalité arrive avec son escorte.",
    exampleEn: "The public figure arrives with their entourage.",
  },
  piqûre: {
    exampleFr: "L'infirmière lui fait une piqûre avant le voyage.",
    exampleEn: "The nurse gives them an injection before the trip.",
  },
  avancée: {
    exampleFr: "Cette avancée médicale améliore les soins aux patients.",
    exampleEn: "This medical advance improves patient care.",
  },
  extrait: {
    exampleFr: "Cet extrait du roman donne envie de lire la suite.",
    exampleEn: "This excerpt from the novel makes you want to read more.",
  },
  pagaille: {
    exampleFr: "Après le déménagement, l'appartement est en pagaille.",
    exampleEn: "After the move, the apartment is a mess.",
  },
  caramel: {
    exampleFr: "J'ajoute du caramel sur la glace à la vanille.",
    exampleEn: "I add caramel to the vanilla ice cream.",
  },
  famine: {
    exampleFr: "La famine touche encore plusieurs régions.",
    exampleEn: "Famine is still affecting several regions.",
  },
  stockage: {
    exampleFr: "Le stockage des photos prend beaucoup de place.",
    exampleEn: "Storing the photos takes up a lot of space.",
  },
  veillée: {
    exampleFr: "La famille organise une veillée après le dîner.",
    exampleEn: "The family is holding an evening gathering after dinner.",
  },
  stéroïde: {
    exampleFr: "Le médecin prescrit un stéroïde pour le traitement.",
    exampleEn: "The doctor prescribes a steroid as part of the treatment.",
  },
  skate: {
    exampleFr: "Il range son skate après la séance au parc.",
    exampleEn: "He puts away his skateboard after the session at the park.",
  },
  soutif: {
    exampleFr: "Elle achète un nouveau soutif dans cette boutique.",
    exampleEn: "She's buying a new bra at this shop.",
  },
  sociopathe: {
    exampleFr: "Le personnage principal du roman est un sociopathe.",
    exampleEn: "The main character in the novel is a sociopath.",
  },
  splendeur: {
    exampleFr: "La splendeur du palais attire des visiteurs du monde entier.",
    exampleEn: "The splendor of the palace attracts visitors from around the world.",
  },
  parchemin: {
    exampleFr: "Le texte ancien est écrit sur du parchemin.",
    exampleEn: "The ancient text is written on parchment.",
  },
  respirateur: {
    exampleFr: "Le patient a besoin d'un respirateur pour l'aider à respirer.",
    exampleEn: "The patient needs a respirator to help him breathe.",
  },
  derby: {
    exampleFr: "Le derby attire des milliers de supporters au stade.",
    exampleEn: "The derby draws thousands of fans to the stadium.",
  },
  encouragement: {
    exampleFr: "Tes encouragements m'aident à continuer.",
    exampleEn: "Your encouragement helps me keep going.",
  },
  mortalité: {
    exampleFr: "La mortalité infantile a diminué dans cette région.",
    exampleEn: "Infant mortality has decreased in this region.",
  },
  civière: {
    exampleFr: "Les secouristes transportent le blessé sur une civière.",
    exampleEn: "The rescue workers carry the injured person on a stretcher.",
  },
  trachée: {
    exampleFr: "La trachée permet à l'air de passer vers les poumons.",
    exampleEn: "The trachea lets air pass to the lungs.",
  },
  crique: {
    exampleFr: "Nous avons nagé dans une petite crique abritée.",
    exampleEn: "We swam in a small sheltered cove.",
  },
  ale: {
    exampleFr: "Il commande une ale dans un pub de Dublin.",
    exampleEn: "He orders an ale in a pub in Dublin.",
  },
  prémonition: {
    exampleFr: "Elle a eu une prémonition avant le voyage.",
    exampleEn: "She had a premonition before the trip.",
  },
  sternum: {
    exampleFr: "Il s'est blessé au sternum pendant le match.",
    exampleEn: "He injured his sternum during the match.",
  },
  détritus: {
    exampleFr: "Les détritus doivent être jetés dans la poubelle.",
    exampleEn: "The litter must be put in the bin.",
  },
  potin: {
    exampleFr: "Cette statuette ancienne est faite en potin.",
    exampleEn: "This ancient statuette is made of pewter.",
  },
  santé: {
    exampleFr: "Une bonne alimentation est importante pour la santé.",
    exampleEn: "A healthy diet is important for your health.",
  },
  dentiste: {
    exampleFr: "Je vais chez le dentiste demain matin.",
    exampleEn: "I'm going to the dentist tomorrow morning.",
  },
  douleur: {
    exampleFr: "La douleur disparaît après quelques heures de repos.",
    exampleEn: "The pain goes away after a few hours of rest.",
  },
  pharmacie: {
    exampleFr: "Je vais à la pharmacie après le travail.",
    exampleEn: "I'm going to the pharmacy after work.",
  },
  maladie: {
    exampleFr: "Cette maladie se soigne avec un traitement adapté.",
    exampleEn: "This illness is treated with the right medication.",
  },
  médicament: {
    exampleFr: "Je prends mon médicament après le repas.",
    exampleEn: "I take my medicine after the meal.",
  },
  corps: {
    exampleFr: "Le médecin examine le corps après l'accident.",
    exampleEn: "The doctor examines the body after the accident.",
  },
  tête: {
    exampleFr: "J'ai mal à la tête depuis ce matin.",
    exampleEn: "I've had a headache since this morning.",
  },
  yeux: {
    exampleFr: "Elle a les yeux bleus.",
    exampleEn: "She has blue eyes.",
  },
  oreilles: {
    exampleFr: "Il se lave les oreilles sous la douche.",
    exampleEn: "He washes his ears in the shower.",
  },
  dents: {
    exampleFr: "Je me brosse les dents après le petit-déjeuner.",
    exampleEn: "I brush my teeth after breakfast.",
  },
  dos: {
    exampleFr: "Il a mal au dos après le sport.",
    exampleEn: "His back hurts after exercising.",
  },
  cœur: {
    exampleFr: "Mon cœur bat vite après la course.",
    exampleEn: "My heart beats fast after the run.",
  },
  estomac: {
    exampleFr: "J'ai mal à l'estomac après le repas.",
    exampleEn: "My stomach hurts after the meal.",
  },
  météo: {
    exampleFr: "La météo annonce du soleil pour demain.",
    exampleEn: "The forecast says it will be sunny tomorrow.",
  },
  soleil: {
    exampleFr: "Le soleil se lève à six heures en été.",
    exampleEn: "The sun rises at six o'clock in summer.",
  },
  pluie: {
    exampleFr: "La pluie commence après le déjeuner.",
    exampleEn: "The rain starts after lunch.",
  },
  neige: {
    exampleFr: "La neige recouvre la route en hiver.",
    exampleEn: "Snow covers the road in winter.",
  },
  vent: {
    exampleFr: "Le vent souffle fort près de la mer.",
    exampleEn: "The wind is blowing hard near the sea.",
  },
  ciel: {
    exampleFr: "Le ciel est bleu ce matin.",
    exampleEn: "The sky is blue this morning.",
  },
  nuageux: {
    exampleFr: "Le ciel est nuageux, mais il ne pleut pas.",
    exampleEn: "It's cloudy, but it isn't raining.",
  },
  orageux: {
    exampleFr: "Le ciel devient orageux avant la pluie.",
    exampleEn: "The sky is getting stormy before the rain.",
  },
  cadeau: {
    exampleFr: "J'offre un cadeau à ma sœur pour son anniversaire.",
    exampleEn: "I'm giving my sister a present for her birthday.",
  },
  anniversaire: {
    exampleFr: "On fête son anniversaire samedi soir.",
    exampleEn: "We're celebrating their birthday on Saturday night.",
  },
  film: {
    exampleFr: "Nous regardons un film français ce soir.",
    exampleEn: "We're watching a French movie tonight.",
  },
  série: {
    exampleFr: "Je regarde une série après le travail.",
    exampleEn: "I watch a series after work.",
  },
  journal: {
    exampleFr: "Je lis le journal dans le métro.",
    exampleEn: "I read the newspaper on the subway.",
  },
  photo: {
    exampleFr: "Je prends une photo devant la tour Eiffel.",
    exampleEn: "I'm taking a photo in front of the Eiffel Tower.",
  },
  application: {
    exampleFr: "J'utilise une application pour apprendre le français.",
    exampleEn: "I use an app to learn French.",
  },
  internet: {
    exampleFr: "Je cherche l'horaire du train sur Internet.",
    exampleEn: "I'm looking up the train schedule online.",
  },
  téléphone: {
    exampleFr: "Je téléphone à ma mère en rentrant.",
    exampleEn: "I call my mother on my way home.",
  },
  message: {
    exampleFr: "J'envoie un message à mon ami après le cours.",
    exampleEn: "I send my friend a message after class.",
  },
  vente: {
    exampleFr: "Cette boutique organise une vente samedi.",
    exampleEn: "This shop is having a sale on Saturday.",
  },
  promotion: {
    exampleFr: "Cette promotion est valable jusqu'à samedi.",
    exampleEn: "This promotion is valid until Saturday.",
  },
  taille: {
    exampleFr: "Je voudrais essayer cette veste en taille moyenne.",
    exampleEn: "I'd like to try this jacket in a medium size.",
  },
  couleur: {
    exampleFr: "Quelle couleur préfères-tu pour cette chemise ?",
    exampleEn: "Which color do you prefer for this shirt?",
  },
  police: {
    exampleFr: "La police arrive après l'accident.",
    exampleEn: "The police arrive after the accident.",
  },
  amende: {
    exampleFr: "Il a reçu une amende pour excès de vitesse.",
    exampleEn: "He got a fine for speeding.",
  },
  sécurité: {
    exampleFr: "La sécurité des passagers est une priorité.",
    exampleEn: "Passenger safety is a priority.",
  },
  danger: {
    exampleFr: "Ce panneau indique un danger sur la route.",
    exampleEn: "This sign warns of danger on the road.",
  },
  interdit: {
    exampleFr: "Il est interdit de fumer dans le train.",
    exampleEn: "Smoking is forbidden on the train.",
  },
  autorisé: {
    exampleFr: "Le stationnement est autorisé dans cette rue.",
    exampleEn: "Parking is allowed on this street.",
  },
  perdu: {
    exampleFr: "J'ai perdu mon billet de train.",
    exampleEn: "I've lost my train ticket.",
  },
  retrouvé: {
    exampleFr: "J'ai retrouvé mes clés sous le canapé.",
    exampleEn: "I found my keys under the sofa.",
  },
  urgent: {
    exampleFr: "J'ai reçu un message urgent de ma collègue.",
    exampleEn: "I received an urgent message from my colleague.",
  },
  paysage: {
    exampleFr: "Le paysage change quand on monte dans la montagne.",
    exampleEn: "The landscape changes as you go up the mountain.",
  },
  campagne: {
    exampleFr: "Nous passons le week-end à la campagne.",
    exampleEn: "We're spending the weekend in the countryside.",
  },
  forêt: {
    exampleFr: "Nous marchons dans la forêt après le déjeuner.",
    exampleEn: "We're walking in the forest after lunch.",
  },
  mer: {
    exampleFr: "La mer est calme ce matin.",
    exampleEn: "The sea is calm this morning.",
  },
  île: {
    exampleFr: "Cette île se trouve près de la côte.",
    exampleEn: "This island is near the coast.",
  },
  bibliothèque: {
    exampleFr: "Je travaille à la bibliothèque après les cours.",
    exampleEn: "I study at the library after class.",
  },
  cinéma: {
    exampleFr: "Nous allons au cinéma vendredi soir.",
    exampleEn: "We're going to the cinema on Friday night.",
  },
  théâtre: {
    exampleFr: "La pièce commence à huit heures au théâtre.",
    exampleEn: "The play starts at eight at the theater.",
  },
  stade: {
    exampleFr: "Les supporters arrivent au stade avant le match.",
    exampleEn: "The fans arrive at the stadium before the match.",
  },
  restaurant: {
    exampleFr: "Nous dînons dans un petit restaurant près de la gare.",
    exampleEn: "We're having dinner at a small restaurant near the station.",
  },
  supermarché: {
    exampleFr: "Je vais au supermarché acheter du lait et du pain.",
    exampleEn: "I'm going to the supermarket to buy milk and bread.",
  },
  quartier: {
    exampleFr: "Ce quartier est calme le soir.",
    exampleEn: "This neighborhood is quiet in the evening.",
  },
  "centre-ville": {
    exampleFr: "La gare se trouve en centre-ville.",
    exampleEn: "The station is in the city center.",
  },
  avenue: {
    exampleFr: "Le musée est au bout de cette avenue.",
    exampleEn: "The museum is at the end of this avenue.",
  },
  pont: {
    exampleFr: "Nous traversons le pont à pied.",
    exampleEn: "We're crossing the bridge on foot.",
  },
  carrefour: {
    exampleFr: "Tournez à gauche au prochain carrefour.",
    exampleEn: "Turn left at the next intersection.",
  },
  feu: {
    exampleFr: "Attends au feu rouge avant de traverser.",
    exampleEn: "Wait at the red light before crossing.",
  },
  trottoir: {
    exampleFr: "Les piétons marchent sur le trottoir.",
    exampleEn: "Pedestrians walk on the sidewalk.",
  },
  arrêt: {
    exampleFr: "Le bus s'arrête devant l'école.",
    exampleEn: "The bus stops in front of the school.",
  },
  direction: {
    exampleFr: "Nous prenons la direction de la gare.",
    exampleEn: "We're heading toward the station.",
  },
  carte: {
    exampleFr: "Je regarde la carte pour trouver le musée.",
    exampleEn: "I'm looking at the map to find the museum.",
  },
  numéro: {
    exampleFr: "Quel est le numéro de votre chambre d'hôtel ?",
    exampleEn: "What is your hotel room number?",
  },
  âge: {
    exampleFr: "Quel âge as-tu ?",
    exampleEn: "How old are you?",
  },
  identité: {
    exampleFr: "Vous devez présenter une pièce d'identité à l'hôtel.",
    exampleEn: "You need to show identification at the hotel.",
  },
  nationalité: {
    exampleFr: "Quelle est ta nationalité ?",
    exampleEn: "What is your nationality?",
  },
  gratuit: {
    exampleFr: "L'entrée au musée est gratuite le dimanche.",
    exampleEn: "Admission to the museum is free on Sundays.",
  },
  cher: {
    exampleFr: "Ce billet de train est trop cher.",
    exampleEn: "This train ticket is too expensive.",
  },
  professionnel: {
    exampleFr: "Elle garde un ton professionnel pendant la réunion.",
    exampleEn: "She keeps a professional tone during the meeting.",
  },
  personnel: {
    exampleFr: "C'est une décision personnelle.",
    exampleEn: "It's a personal decision.",
  },
  correct: {
    exampleFr: "Ta réponse est correcte.",
    exampleEn: "Your answer is correct.",
  },
  "nord-est": {
    exampleFr: "Lille se trouve au nord-est de Paris.",
    exampleEn: "Lille is northeast of Paris.",
  },
  mai: {
    exampleFr: "Nous partons en vacances en mai.",
    exampleEn: "We're going on vacation in May.",
  },
  fait: {
    exampleFr: "C'est un fait important à retenir.",
    exampleEn: "That's an important fact to remember.",
  },
  as: {
    exampleFr: "J'ai un as dans ma main au poker.",
    exampleEn: "I have an ace in my hand in poker.",
  },
  dan: {
    exampleFr: "Il a obtenu son premier dan en karaté.",
    exampleEn: "He earned his first dan in karate.",
  },
  "sud-est": {
    exampleFr: "La ville se trouve au sud-est de la région.",
    exampleEn: "The city is in the southeast of the region.",
  },
  tan: {
    exampleFr: "Le tan sert à transformer les peaux en cuir.",
    exampleEn: "Tannin is used to turn hides into leather.",
  },
  besoin: {
    exampleFr: "J'ai besoin d'un billet pour le train.",
    exampleEn: "I need a ticket for the train.",
  },
  accord: {
    exampleFr: "Cet accord de guitare est facile à jouer.",
    exampleEn: "This guitar chord is easy to play.",
  },
  vie: {
    exampleFr: "La vie à Paris est très différente de la vie à la campagne.",
    exampleEn: "Life in Paris is very different from life in the countryside.",
  },
  monde: {
    exampleFr: "Il y a beaucoup de monde dans le métro ce matin.",
    exampleEn: "There are a lot of people on the subway this morning.",
  },
  dieu: {
    exampleFr: "Dans cette histoire, le dieu protège les voyageurs.",
    exampleEn: "In this story, the god protects the travelers.",
  },
  mieux: {
    exampleFr: "Elle fait de son mieux pour réussir l'examen.",
    exampleEn: "She's doing her best to pass the exam.",
  },
  gens: {
    exampleFr: "Les gens attendent le bus sous la pluie.",
    exampleEn: "People are waiting for the bus in the rain.",
  },
  foi: {
    exampleFr: "J'ai foi en son projet.",
    exampleEn: "I have faith in his project.",
  },
  étai: {
    exampleFr: "L'étai soutient le toit pendant les travaux.",
    exampleEn: "The prop supports the roof during the construction work.",
  },
  monsieur: {
    exampleFr: "Bonjour, monsieur, votre table est prête.",
    exampleEn: "Good evening, sir. Your table is ready.",
  },
  argent: {
    exampleFr: "J'économise de l'argent pour voyager cet été.",
    exampleEn: "I'm saving money to travel this summer.",
  },
  nom: {
    exampleFr: "Quel est votre nom de famille ?",
    exampleEn: "What is your last name?",
  },
  raison: {
    exampleFr: "Tu as raison, le train part à neuf heures.",
    exampleEn: "You're right; the train leaves at nine.",
  },
  maman: {
    exampleFr: "Ma maman vient me chercher après l'école.",
    exampleEn: "My mom is picking me up after school.",
  },
  reste: {
    exampleFr: "Il reste deux places dans le train.",
    exampleEn: "There are two seats left on the train.",
  },
  air: {
    exampleFr: "L'air de la montagne est frais ce matin.",
    exampleEn: "The mountain air is fresh this morning.",
  },
  moment: {
    exampleFr: "C'est le bon moment pour partir.",
    exampleEn: "This is the right time to leave.",
  },
  an: {
    exampleFr: "Mon frère a vingt ans cette année.",
    exampleEn: "My brother turns twenty this year.",
  },
  université: {
    exampleFr: "Elle étudie la médecine à l'université de Lyon.",
    exampleEn: "She studies medicine at the University of Lyon.",
  },
  travail: {
    exampleFr: "Je commence le travail à huit heures.",
    exampleEn: "I start work at eight o'clock.",
  },
  métier: {
    exampleFr: "Quel métier veux-tu faire plus tard ?",
    exampleEn: "What job would you like to do in the future?",
  },
  emploi: {
    exampleFr: "Il cherche un emploi près de chez lui.",
    exampleEn: "He's looking for a job near his home.",
  },
  entreprise: {
    exampleFr: "Cette entreprise recrute de nouveaux employés.",
    exampleEn: "This company is hiring new employees.",
  },
  directeur: {
    exampleFr: "Le directeur accueille les visiteurs à l'entrée.",
    exampleEn: "The director welcomes visitors at the entrance.",
  },
  directrice: {
    exampleFr: "La directrice commence la réunion à neuf heures.",
    exampleEn: "The director starts the meeting at nine o'clock.",
  },
  malade: {
    exampleFr: "Je suis malade, alors je reste à la maison.",
    exampleEn: "I'm sick, so I'm staying home.",
  },
  urgences: {
    exampleFr: "Ils conduisent le blessé aux urgences.",
    exampleEn: "They're taking the injured person to the emergency room.",
  },
};

const singularNounsEndingInS = new Set(["temps", "corps", "prix", "fils", "choix", "tapis", "progrès", "pays", "avis", "cours"]);

function nounPhrase(fr: string) {
  if (/^(?:le|la|les|l'|un|une|des|du|de la|de l')\s*/i.test(fr)) return fr;
  if (fr.endsWith("s") && !singularNounsEndingInS.has(fr)) return `les ${fr}`;

  const masculineEnding = /(?:age|isme|ège|ème|eau|phone|scope)$/i.test(fr);
  const feminineEnding = /(?:tion|sion|té|ette|ance|ence|ure|ie|esse|ade|ude|euse|ière|ique|e)$/i.test(fr);
  return `${feminineEnding && !masculineEnding ? "une" : "un"} ${fr}`;
}

function englishNounPhrase(definition: string) {
  const cleaned = definition
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/[.;]+$/, "")
    .trim();
  if (/^(?:a|an|the|some|many|my|your|his|her|our|their|no)\b/i.test(cleaned)) return cleaned;
  if (/^(?:advice|air|clothing|courage|food|furniture|health|headwear|homework|information|knowledge|luggage|love|material|money|music|progress|storage|time|water|work)\b/i.test(cleaned)) {
    return cleaned;
  }
  return `${/^[aeiou]/i.test(cleaned) ? "an" : "a"} ${cleaned}`;
}

function withDe(phrase: string) {
  if (phrase.startsWith("un ")) return `d'${phrase}`;
  if (phrase.startsWith("une ")) return `d'${phrase}`;
  if (phrase.startsWith("du ") || phrase.startsWith("des ") || phrase.startsWith("de la ") || phrase.startsWith("de l'")) return phrase;
  if (phrase.startsWith("le ")) return `du ${phrase.slice(3)}`;
  if (phrase.startsWith("la ")) return `de la ${phrase.slice(3)}`;
  if (phrase.startsWith("les ")) return `des ${phrase.slice(4)}`;
  if (phrase.startsWith("l'")) return `de ${phrase}`;
  return `de ${phrase}`;
}

function nounExample(fr: string, definition: string, category: DrillCategory): Example {
  const phrase = nounPhrase(fr);
  const englishPhrase = englishNounPhrase(definition);
  const meaning = definition.toLowerCase();

  if (/\b(person|man|woman|lady|gentleman|friend|teacher|student|doctor|colleague|worker|parent|brother|sister|sergeant|writer|enthusiast|buff|prostitute|escort|organizer|host|deserter|collaborator)\b/.test(meaning)) {
    return {
      exampleFr: `J'ai rencontré ${phrase} au café.`,
      exampleEn: `I met ${englishPhrase} at the café.`,
    };
  }
  if (/\b(step|pace)\b/.test(meaning)) {
    return {
      exampleFr: `Il fait ${phrase} en avant.`,
      exampleEn: `He takes ${definition} forward.`,
    };
  }
  if (/\b(animal|dog|cat|bird|horse|fish|insect|mammal|reptile|pet)\b/.test(meaning)) {
    return {
      exampleFr: `Le vétérinaire examine ${phrase} pendant la consultation.`,
      exampleEn: `The veterinarian examines ${englishPhrase} during the appointment.`,
    };
  }
  if (/\b(plant|flower|tree|grass|herb|shrub)\b/.test(meaning)) {
    return {
      exampleFr: `J'arrose ${phrase} chaque matin.`,
      exampleEn: `I water ${englishPhrase} every morning.`,
    };
  }
  if (/\b(clothing|garment|shoe|hat|coat|dress|shirt|trousers|skirt)\b/.test(meaning)) {
    return {
      exampleFr: `Elle porte ${phrase} pour sortir.`,
      exampleEn: `She wears ${englishPhrase} when she goes out.`,
    };
  }
  if (/\b(body|skin|hair|face|chest|hand|foot|finger|leg|arm|organ|tooth|eye|ear|nose|mouth)\b/.test(meaning)) {
    return {
      exampleFr: `Le médecin examine ${phrase} pendant la consultation.`,
      exampleEn: `The doctor examines ${englishPhrase} during the appointment.`,
    };
  }
  if (/\b(disease|illness|medicine|drug|medical condition)\b/.test(meaning)) {
    return {
      exampleFr: `Le médecin parle ${withDe(phrase)} avec le patient.`,
      exampleEn: `The doctor discusses ${englishPhrase} with the patient.`,
    };
  }
  if (/\b(language|letter|word|alphabet)\b/.test(meaning)) {
    return {
      exampleFr: `J'apprends ${phrase} pour mieux lire le document.`,
      exampleEn: `I'm learning ${englishPhrase} so I can read the document more easily.`,
    };
  }
  if (/\b(music|song|dance|sport|game|football)\b/.test(meaning)) {
    return {
      exampleFr: `Nous pratiquons ${phrase} après les cours.`,
      exampleEn: `We practice ${englishPhrase} after class.`,
    };
  }
  if (/\b(metal|material|substance|fabric|stone|wood)\b/.test(meaning)) {
    return {
      exampleFr: `Cette table est fabriquée avec ${phrase}.`,
      exampleEn: `This table is made with ${englishPhrase}.`,
    };
  }
  if (/\b(weapon|rifle|gun|sword|knife)\b/.test(meaning)) {
    return {
      exampleFr: `Le garde range ${phrase} après son service.`,
      exampleEn: `The guard puts away ${englishPhrase} after his shift.`,
    };
  }
  if (/\b(money|currency|payment|salary|price|cost)\b/.test(meaning)) {
    return {
      exampleFr: `Je vérifie ${phrase} avant de payer.`,
      exampleEn: `I check ${definition} before paying.`,
    };
  }
  if (/\b(boat|ship|vessel|port|harbor|harbour)\b/.test(meaning)) {
    return {
      exampleFr: `Le bateau arrive au port avec ${phrase} à bord.`,
      exampleEn: `The boat arrives at the port with ${englishPhrase} on board.`,
    };
  }
  if (/\b(book|notebook|pen|pencil|exam|answer|question|class|course|grade)\b/.test(meaning)) {
    return {
      exampleFr: `J'utilise ${phrase} pour réviser.`,
      exampleEn: `I use ${englishPhrase} to study.`,
    };
  }
  if (/\b(mark|spot|stain|trace)\b/.test(meaning)) {
    return {
      exampleFr: `Il y a ${phrase} sur le mur.`,
      exampleEn: `There is ${englishPhrase} on the wall.`,
    };
  }
  if (/\b(sound|noise|voice)\b/.test(meaning)) {
    return {
      exampleFr: `J'entends ${phrase} dans la rue.`,
      exampleEn: `I can hear ${englishPhrase} in the street.`,
    };
  }
  if (/\b(idea|notion|concept|decision|opinion)\b/.test(meaning)) {
    return {
      exampleFr: `Elle a partagé ${phrase} avec son équipe.`,
      exampleEn: `She shared ${englishPhrase} with her team.`,
    };
  }
  if (/\b(tool|device|instrument|machine|object)\b/.test(meaning)) {
    return {
      exampleFr: `J'utilise ${phrase} pour réparer le vélo.`,
      exampleEn: `I use ${englishPhrase} to repair the bike.`,
    };
  }
  if (/\b(event|party|meeting|celebration|concert)\b/.test(meaning)) {
    return {
      exampleFr: `Nous avons organisé ${phrase} samedi.`,
      exampleEn: `We organized ${englishPhrase} on Saturday.`,
    };
  }
  if (/\b(joy|happiness|fear|love|sadness|anger|surprise)\b/.test(meaning)) {
    return {
      exampleFr: `Il parle de ${withDe(phrase)} avec son ami.`,
      exampleEn: `He talks about ${definition} with his friend.`,
    };
  }
  if (/\b(advice|counsel)\b/.test(meaning)) {
    return {
      exampleFr: "Je vais suivre le conseil de ma professeure.",
      exampleEn: "I'm going to follow my teacher's advice.",
    };
  }
  if (/\b(speech|discourse|address|presentation)\b/.test(meaning)) {
    return {
      exampleFr: "Le discours commence à dix heures.",
      exampleEn: "The speech starts at ten o'clock.",
    };
  }
  if (/\brescue\b/.test(meaning)) {
    return {
      exampleFr: "Le sauvetage des randonneurs a duré toute la nuit.",
      exampleEn: "The rescue of the hikers lasted all night.",
    };
  }
  if (/\b(difficulty|problem|obstacle)\b/.test(meaning)) {
    return {
      exampleFr: "Cette difficulté ne nous empêche pas d'avancer.",
      exampleEn: "This difficulty doesn't stop us from moving forward.",
    };
  }
  if (/\b(progress|advance|improvement)\b/.test(meaning)) {
    return {
      exampleFr: "Les travaux avancent rapidement.",
      exampleEn: "The work is progressing quickly.",
    };
  }
  if (/\b(rebellion|mutiny|revolt)\b/.test(meaning)) {
    return {
      exampleFr: "La révolte a commencé dans la capitale.",
      exampleEn: "The rebellion began in the capital.",
    };
  }
  if (/\b(storage|storing)\b/.test(meaning)) {
    return {
      exampleFr: "Le stockage des fichiers se fait dans le cloud.",
      exampleEn: "The files are stored in the cloud.",
    };
  }
  if (/\b(gathering|evening gathering)\b/.test(meaning)) {
    return {
      exampleFr: "La famille organise une veillée après le dîner.",
      exampleEn: "The family is holding an evening gathering after dinner.",
    };
  }
  if (/\b(embarrassment|embarrassing)\b/.test(meaning)) {
    return {
      exampleFr: "Son erreur lui a causé beaucoup d'embarras.",
      exampleEn: "His mistake caused him a lot of embarrassment.",
    };
  }
  if (/\b(wallet|ring|headwear|headgear|skateboard|bra|parchment|stretcher|respirator|steroid)\b/.test(meaning)) {
    return {
      exampleFr: `J'ai laissé ${phrase} sur la table.`,
      exampleEn: `I left ${definition} on the table.`,
    };
  }
  if (/\b(food|bread|meal|fruit|vegetable|meat|cheese|drink|coffee|tea|cake|chicken|fish)\b/.test(meaning) || category === "Food & drink") {
    return {
      exampleFr: `Je prépare ${phrase} pour le dîner.`,
      exampleEn: `I'm preparing ${englishPhrase} for dinner.`,
    };
  }
  if (/\b(place|city|village|building|station|street|road|country|museum|park|beach|river|mountain|school|office|shop|store|bank|church)\b/.test(meaning)) {
    return {
      exampleFr: `Nous visitons ${phrase} ce week-end.`,
      exampleEn: `We're visiting ${englishPhrase} this weekend.`,
    };
  }
  if (/\b(ticket|train|bus|car|plane|platform|suitcase|luggage|passport|destination)\b/.test(meaning) || category === "Travel") {
    return {
      exampleFr: `Je cherche ${phrase} avant le départ.`,
      exampleEn: `I'm looking for ${englishPhrase} before departure.`,
    };
  }
  if (/\b(book|notebook|pen|pencil|exam|answer|question|class|course|grade)\b/.test(meaning)) {
    return {
      exampleFr: `J'utilise ${phrase} pour réviser.`,
      exampleEn: `I use ${definition} to study.`,
    };
  }
  if (category === "Family") {
    return {
      exampleFr: `Je retrouve ${phrase} au dîner.`,
      exampleEn: `I meet ${englishPhrase} at dinner.`,
    };
  }
  if (category === "Home") {
    return {
      exampleFr: `Je nettoie ${phrase} le samedi matin.`,
      exampleEn: `I clean ${englishPhrase} on Saturday morning.`,
    };
  }
  return {
    exampleFr: `Cette histoire parle ${withDe(phrase)}.`,
    exampleEn: `This story is about ${englishPhrase}.`,
  };
}

function createExample(fr: string, definition: string, category: DrillCategory) {
  const englishDefinition = definition
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/[.;]+$/, "");
  const normalizedWord = fr.replace(/^(?:le |la |les |l'|un |une |des )/i, "");

  const contextualExample = contextualExamples[fr] ?? contextualExamples[normalizedWord];
  if (contextualExample) return contextualExample;

  if (category === "Verbs" || /^to\s/i.test(definition)) {
    const infinitive = fr.startsWith("se ")
      ? `me ${fr.slice(3)}`
      : fr.startsWith("s'")
        ? `m'${fr.slice(2)}`
        : fr;
    return {
      exampleFr: `Je veux ${infinitive}.`,
      exampleEn: `I want to ${definition.replace(/^to\s+/i, "").replace(/[.;]+$/, "")}.`,
    };
  }

  if (category === "Adjectives") {
    const feminine = /feminine/i.test(definition) || fr.endsWith("e");
    const subjectFr = feminine ? "Cette maison" : "Ce livre";
    const subjectEn = feminine ? "This house" : "This book";
    return {
      exampleFr: `${subjectFr} est ${fr}.`,
      exampleEn: `${subjectEn} is ${englishDefinition}.`,
    };
  }

  if (category === "Greetings") {
    return {
      exampleFr: `Je dis « ${fr} » dans une conversation.`,
      exampleEn: `I say “${fr}” in a conversation.`,
    };
  }

  if (category === "Numbers") {
    return {
      exampleFr: `J'écris « ${fr} » dans mon exercice.`,
      exampleEn: `I write “${fr}” in my exercise.`,
    };
  }

  if (category === "Time") {
    return {
      exampleFr: `J'utilise « ${fr} » pour parler du temps.`,
      exampleEn: `I use “${fr}” to talk about time.`,
    };
  }

  if (category === "Adverbs") {
    const isResponse = fr === "oui" || fr === "non";
    return {
      exampleFr: isResponse
        ? `Je réponds « ${fr} » à la question.`
        : /ly\b/.test(englishDefinition)
          ? `Elle répond ${fr} à la question.`
          : `Je place « ${fr} » dans une phrase pour préciser le contexte.`,
      exampleEn: isResponse
        ? `I answer “${fr}” to the question.`
        : /ly\b/.test(englishDefinition)
          ? `She answers ${englishDefinition} to the question.`
          : `I use “${fr}” in a sentence to add context.`,
    };
  }

  if (category === "Nouns" || category === "Family" || category === "Food & drink" || category === "Travel" || category === "Home" || category === "School & work" || category === "Daily life") {
    return nounExample(fr, definition, category);
  }

  return nounExample(fr, definition, category);
}

export const vocabulary10000: DrillWord[] = (rawVocabulary as CompactEntry[]).map(
  ([rawFr, rawDefinition, rawCategory]) => {
    const fr = rawFr === "man" ? "ma" : rawFr;
    const definition = rawFr === "man"
      ? "my (before a feminine noun)"
      : rawFr === "fous"
        ? "crazy (masculine plural)"
        : rawDefinition;
    const category = rawCategory as DrillCategory;
    return {
      fr,
      id: definition,
      category,
      ...createExample(fr, definition, category),
    };
  },
);

// Kept as alias for any existing imports
export const vocabulary4000 = vocabulary10000;
