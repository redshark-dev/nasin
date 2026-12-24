import { build, meanings, phrase, word } from '../make'

export default [
  [
    word('pilin', ['A heart.', 'Ein Herz.'], ['to feel', 'fühlen'], ['to count', 'zählen'], ['to feel; heart, feeling', 'fühlen, spüren; Herz, Gefühl']),
    word('jaki', ['A messy scribble.', 'Ein wirres Gekritzel.'], ['dirty', 'schmutzig'], ['clean', 'sauber'], ['dirty, disgusting, rotten', 'schmutzig, ekelhaft, verfault']),
    word('monsuta', ['A row of sharp teeth.', 'Eine Reihe spitzer Zähne.'], ['scary', 'gruselig'], ['friendly', 'freundlich'], ['fear, something scary', 'Angst, etwas Gruseliges']),
    word('pakala', ['Something with a crack in it.', 'Etwas mit einem Riss.'], ['to break', 'kaputtmachen'], ['to build', 'bauen'], ['to break, to harm; damage, mistake', 'zerbrechen, schaden; Schaden, Fehler']),
    meanings({ pilin: ['feel', 'spüren'], jaki: ['dirty', 'schmutzig'], monsuta: ['scary', 'gruselig'], pakala: ['to harm', 'Schaden anrichten'] }),
    phrase('pilin pona', ['pilin with a description.', 'pilin mit einer Beschreibung.'], ['to feel good', 'sich gut fühlen'], ['to feel cold', 'frieren'], ['pilin wawa: to feel strong', 'pilin wawa: sich stark fühlen']),
    phrase('mi pilin nasa', ['How do I feel?', 'Wie fühle ich mich?'], ['I feel strange', 'Ich fühle mich komisch'], ['I feel great', 'Ich fühle mich großartig'], ['No e: it is how I feel', 'Kein e: So fühle ich mich']),
    phrase('sina pilin seme?', ['A question among friends.', 'Eine Frage unter Freunden.'], ['How are you?', 'Wie geht es dir?'], ['What are you doing?', 'Was machst du?'], ['You feel what?', 'Wörtlich: Du fühlst was?']),
    phrase('mi pilin monsuta tan soweli', ['tan: because of.', 'tan: wegen.'], ['I am scared of animals', 'Ich habe Angst vor Tieren'], ['Animals are scared of me', 'Tiere haben Angst vor mir'], ['pilin monsuta: to be scared', 'pilin monsuta: Angst haben']),
  ],
  [
    phrase('sina pona e pilin mi', ['You improve my feeling.', 'Du verbesserst mein Gefühl.'], ['You make me feel better', 'Durch dich geht es mir besser'], ['You feel good', 'Du fühlst dich gut'], ['pilin mi: my feeling', 'pilin mi: mein Gefühl']),
    phrase('kon li jaki tawa pilin mi', ['How does the air feel?', 'Wie fühlt sich die Luft an?'], ['The air feels foul to me', 'Die Luft kommt mir eklig vor'], ['The air does me good', 'Die Luft tut mir gut'], ['tawa pilin mi: to my senses', 'tawa pilin mi: für meine Sinne']),
    phrase('toki!', ['One word can be enough.', 'Ein Wort kann genügen.'], ['Hello!', 'Hallo!'], ['Quiet!', 'Ruhe!'], ['Or: Let’s talk!', 'Oder: Reden wir!']),
    phrase('kama pona!', ['You saw this on your very first card.', 'Das stand auf deiner allerersten Karte.'], ['Welcome!', 'Willkommen!'], ['Goodbye!', 'Tschüss!'], ['A good arrival', 'Wörtlich: gutes Ankommen']),
    phrase('sona.', ['Someone explains something. You nod.', 'Jemand erklärt etwas. Du nickst.'], ['I see', 'Ich verstehe'], ['I forgot', 'Vergessen'], ['Understood, got it', 'Verstanden, alles klar']),
    phrase('lon.', ['Someone says something true.', 'Jemand sagt etwas Wahres.'], ['That’s right', 'Stimmt'], ['No way', 'Auf keinen Fall'], ['lon: real, true', 'lon: echt, wahr']),
    phrase('wawa!', ['Someone shows you a great trick.', 'Jemand zeigt dir einen tollen Trick.'], ['Amazing!', 'Fantastisch!'], ['How boring!', 'Wie langweilig!'], ['And pona! simply means: Good!', 'Und pona! heißt einfach: Gut!']),
    phrase('pipi!', ['Someone jumps onto a chair.', 'Jemand springt auf einen Stuhl.'], ['Eek, a bug!', 'Iih, ein Käfer!'], ['Good morning!', 'Guten Morgen!'], ['Almost any word can be a call', 'Fast jedes Wort kann ein Ausruf sein']),
    build('mi pilin ike tan pali.', ['I feel bad because of work.', 'Mir geht es schlecht wegen der Arbeit.'], 'ala'),
    build('o weka e jaki!', ['Please remove the filth!', 'Entferne bitte den Schmutz!'], 'pipi'),
  ],
  [
    word('a', ['A shout with a little tail.', 'Ein Ausruf mit einem Schwänzchen.'], ['ah! oh!', 'ah! oh!'], ['no', 'nein'], ['any sound of joy, surprise or doubt', 'jeder Laut der Freude, Überraschung oder des Zögerns']),
    phrase('suwi a!', ['a stands after a word.', 'a steht hinter einem Wort.'], ['How sweet!', 'Wie süß!'], ['Not sweet', 'Nicht süß'], ['a adds feeling', 'a bringt Gefühl hinein']),
    phrase('a a a!', ['Say it out loud.', 'Sag es laut.'], ['Hahaha!', 'Hahaha!'], ['Oh no!', 'Oh nein!'], ['Three times a: laughter', 'Dreimal a: Lachen']),
    phrase('mi sona ala a e ni!', ['a makes the word before it stronger.', 'a verstärkt das Wort davor.'], ['I really do not know that!', 'Das weiß ich wirklich nicht!'], ['Ah, I know that!', 'Ah, das weiß ich!'], ['ala a: not at all', 'ala a: überhaupt nicht']),
    phrase('o pana e suwi!', ['Give me the sugar! Is that rude?', 'Gib mir den Zucker! Ist das unhöflich?'], ['No, it is polite', 'Nein, das ist höflich'], ['Yes, a please is missing', 'Ja, ein Bitte fehlt'], ['Toki Pona is polite as it is', 'Toki Pona ist von sich aus höflich']),
    meanings({ a: ['ah', 'ah'], pilin: ['feel', 'spüren'], jaki: ['dirty', 'schmutzig'], pakala: ['to harm', 'Schaden anrichten'] }),
    build('kama pona! ni li kulupu toki.', ['Welcome! This is a language group.', 'Willkommen! Dies ist eine Sprachgruppe.'], 'e'),
    build('sona. mi o kalama sama sina.', ['I see. I should sing like you.', 'Ich verstehe. Ich soll wie du singen.'], 'e'),
    build('toki! sina jan Ema anu seme?', ['Hello! You are Emma, right?', 'Hallo! Du bist Emma, oder?'], 'li'),
  ],
  [build('seme li monsuta e soweli lili?', ['What has scared the little bunny?', 'Was hat das Häschen erschreckt?'], 'o'), build('soweli suli li pakala ala pakala e tomo?', ['Did the large animal damage the house?', 'Hat das große Tier das Haus beschädigt?'], 'seli'), build('sina pali e ni anu seme? wawa!', ['You made this? Amazing!', 'Hast du das gemacht? Toll!'], 'ala'), build('mi pilin ike tan pakala mi.', ['I am upset because of my mistakes.', 'Ich fühle mich schlecht wegen meiner Fehler.'], 'e'), build('a. ni li suli ala.', ['Oh. This is not important.', 'Oh. Das ist nicht wichtig.'], 'o.'), build('soweli ni li pilin monsuta tan telo suli.', ['This animal feels scared because of the ocean.', 'Dieses Tier hat Angst vor dem Ozean.'], 'sewi')],
]
