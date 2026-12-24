import { build, meanings, phrase, word } from '../make'

export default [
  [
    word('lape', ['Someone lying down.', 'Jemand liegt.'], ['to sleep', 'schlafen'], ['to jump', 'springen'], ['to sleep, to rest', 'schlafen, sich ausruhen']),
    word('kalama', ['Lines come out of something open.', 'Aus etwas Offenem kommen Striche.'], ['sound', 'Klang'], ['smell', 'Geruch'], ['sound; to make a sound, to sing', 'Klang, Ton; Geräusche machen, singen']),
    word('musi', ['A big smile with rosy cheeks.', 'Ein breites Lächeln mit roten Wangen.'], ['fun', 'Spaß'], ['work', 'Arbeit'], ['to have fun; funny, interesting', 'Spaß haben; lustig, interessant']),
    word('nasa', ['A spiral. Everything spins.', 'Eine Spirale. Alles dreht sich.'], ['strange', 'seltsam'], ['normal', 'normal'], ['strange, silly, drunk', 'seltsam, albern, betrunken']),
    meanings({ lape: ['sleep', 'schlafen'], musi: ['funny', 'lustig'], nasa: ['strange', 'seltsam'], kalama: ['sound', 'Klang'] }),
    phrase('soweli li utala e jan', ['You know the crossed swords.', 'Du kennst die gekreuzten Schwerter.'], ['The animal attacked someone', 'Das Tier hat jemanden angegriffen'], ['The animal protects someone', 'Das Tier beschützt jemanden'], ['utala: to fight, to attack', 'utala: kämpfen, angreifen']),
    phrase('jan lili li musi tan kalama', ['A small person. Why the fun?', 'Ein kleiner Mensch. Warum der Spaß?'], ['The child has fun because of noises', 'Das Kind hat Spaß wegen der Geräusche'], ['The child sleeps despite the noises', 'Das Kind schläft trotz der Geräusche'], ['tan: because of', 'tan: wegen']),
    build('waso suwi li lape.', ['A cute bird sleeps.', 'Ein süßer Vogel schläft.'], 'e'),
    build('nimi ona li suli.', ['Its name is long.', 'Sein Name ist lang.'], 'e'),
  ],
  [
    word('wile', ['A letter W, like want.', 'Ein großes W, wie wollen.'], ['to want', 'wollen'], ['to forget', 'vergessen'], ['to want, to need', 'wollen, brauchen']),
    word('ken', ['A letter K, like can.', 'Ein großes K, wie können.'], ['can', 'können'], ['must', 'müssen'], ['can, may; possible', 'können, dürfen; möglich']),
    word('alasa', ['A bow and an arrow.', 'Pfeil und Bogen.'], ['to hunt', 'jagen'], ['to cook', 'kochen'], ['to hunt, to seek; to try', 'jagen, suchen; versuchen']),
    meanings({ utala: ['fight', 'kämpfen'], wile: ['want', 'wollen'], ken: ['can', 'können'], alasa: ['try', 'versuchen'] }),
    phrase('wile lape', ['Two actions in a row.', 'Zwei Tätigkeiten hintereinander.'], ['to want to sleep', 'schlafen wollen'], ['to sleep well', 'gut schlafen'], ['wile goes before the main action', 'wile steht vor der Haupttätigkeit']),
    phrase('awen pona', ['awen means to stay. And before another word?', 'awen heißt bleiben. Und vor einem anderen Wort?'], ['to still be good', 'weiterhin gut sein'], ['to become good', 'gut werden'], ['awen before a word: to keep on', 'awen davor: etwas weiterhin tun']),
    phrase('kama sona', ['To come to know.', 'Zum Wissen kommen.'], ['to learn', 'lernen'], ['to forget', 'vergessen'], ['kama before a word: to start, to become', 'kama davor: anfangen, werden']),
    phrase('alasa kama wawa', ['Even 3 in a row work.', 'Sogar 3 hintereinander gehen.'], ['to try to become strong', 'versuchen, stark zu werden'], ['to hunt strong animals', 'starke Tiere jagen'], ['alasa before a word: to try', 'alasa davor: versuchen']),
  ],
  [
    phrase('mi kama sona e toki pona', ['What are you doing right now?', 'Was machst du gerade?'], ['I learn Toki Pona', 'Ich lerne Toki Pona'], ['I invented Toki Pona', 'Ich habe Toki Pona erfunden'], ['Or: I learn a nice language', 'Oder: Ich lerne eine schöne Sprache']),
    phrase('sina alasa tawa ma Tosi', ['alasa stands before tawa.', 'alasa steht vor tawa.'], ['You try to go to Germany', 'Du versuchst, nach Deutschland zu kommen'], ['You hunt in Germany', 'Du jagst in Deutschland'], ['Only a few words work like this, mainly wile, ken, alasa, kama, awen', 'Nur wenige Wörter gehen so, vor allem wile, ken, alasa, kama, awen']),
    phrase('toki ona li awen nasa tawa mi', ['awen stands before nasa.', 'awen steht vor nasa.'], ['His speech is still strange to me', 'Seine Sprache ist mir immer noch fremd'], ['His speech stays with me', 'Seine Sprache bleibt bei mir'], ['awen nasa: still strange', 'awen nasa: immer noch seltsam']),
    build('wile musi', ['to want to have fun', 'Spaß haben wollen']),
    build('alasa kalama', ['to try to sing', 'versuchen, zu singen']),
    build('mi kama sitelen e kasi.', ['I start to draw the plant.', 'Ich fange an, die Pflanze zu malen.'], 'li'),
    build('soweli lili li ken utala musi.', ['The cub can fight playfully.', 'Der Welpe kann verspielt kämpfen.'], 'e'),
    build('mi alasa tawa ma Sonko.', ['I try to go to China.', 'Ich versuche, nach China zu gehen.'], 'li'),
  ],
  [build('waso li awen wile lape.', ['The bird still wants to sleep.', 'Der Vogel will immer noch schlafen.'], 'e'), build('pipi li wile wawa.', ['The bug wants to be strong.', 'Der Käfer möchte kräftig sein.'], 'e'), build('utala li wile e wawa.', ['Fighting requires strength.', 'Kämpfen erfordert Kraft.'], 'pipi'), build('mi kama kalama tan musi.', ['I begin to sing out of joy.', 'Aus Freude fange ich an zu singen.'], 'e'), build('jan musi li alasa lukin e jan weka.', ['The players try to find the absent person.', 'Die Spieler versuchen, die fehlende Person zu finden.'], 'li', ['jan musi li alasa e jan weka.'])],
]
