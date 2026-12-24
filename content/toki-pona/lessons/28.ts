import type { Quiz } from '../../../src/types'
import { build, meanings, phrase, word } from '../make'

const more: Quiz = {
  kind: 'quiz',
  title: ['More words', 'Noch mehr Wörter'],
  front: { signs: 'lanpan', word: 'lanpan' },
  say: 'lanpan',
  ask: ['A rare word for stealing. What could you say instead?', 'Ein seltenes Wort für stehlen. Was könntest du stattdessen sagen?'],
  wrong: ['Not quite. Think of getting something.', 'Nicht ganz. Denk an bekommen.'],
  options: ['kama jo', 'kama lape'],
  right: 0,
  back: { signs: 'kama jo', small: 'lanpan', big: 'kama jo', sub: ['You will meet rare words. You need none of them.', 'Du wirst seltene Wörter treffen. Brauchen wirst du keins davon.'] },
}

export default [
  [
    word('taso', ['A line that stops another one.', 'Ein Strich, der einen anderen aufhält.'], ['but, only', 'aber, nur'], ['and, also', 'und, auch'], ['only; at the start of a sentence: but', 'nur; am Satzanfang: aber']),
    phrase('mi taso li sona e ni', ['taso behind a word.', 'taso hinter einem Wort.'], ['Only I know this', 'Nur ich weiß das'], ['But I know this', 'Aber ich weiß das'], ['Behind a word: only', 'Hinter einem Wort: nur']),
    phrase('mi awen wan taso', ['Only one stays.', 'Nur einer bleibt.'], ['I remain alone', 'Ich bleibe allein'], ['We stay together', 'Wir bleiben zusammen'], ['wan taso: just one, alone', 'wan taso: nur eins, allein']),
    phrase('taso mi awen pilin pona', ['Now taso comes first.', 'Jetzt steht taso ganz vorn.'], ['But I keep my spirits up', 'Aber ich bleibe gut gelaunt'], ['Only I am in a good mood', 'Nur ich bin gut gelaunt'], ['At the start: but', 'Am Anfang: aber']),
    build('mi lukin e waso laso taso.', ['I see a single blue bird.', 'Ich sehe einen einzigen blauen Vogel.'], 'pi', ['mi lukin e waso taso laso.']),
    build('mi wile lape. taso mi ken ala.', ['I want to sleep. But I cannot.', 'Ich will schlafen. Aber ich kann nicht.'], 'la'),
    word('n', ['A sound through the nose.', 'Ein Laut durch die Nase.'], ['hmm', 'hmm'], ['yes!', 'ja!'], ['hmm, umm', 'hmm, ähm']),
    phrase('n... mi sona ala', ['Someone is thinking.', 'Jemand überlegt.'], ['Umm … I don’t know', 'Ähm … ich weiß es nicht'], ['No, I don’t want to', 'Nein, ich will nicht'], ['n is a sound, like a', 'n ist ein Laut, wie a']),
  ],
  [
    word('mu', ['A little animal with round ears.', 'Ein kleines Tier mit runden Ohren.'], ['moo!', 'muh!'], ['quiet!', 'Ruhe!'], ['moo, meow, woof: any animal sound', 'muh, miau, wau: jeder Tierlaut']),
    phrase('soweli mute! mu mu mu mu mu mu.', ['Count the sounds.', 'Zähl die Laute.'], ['Many cows! Moo, moo, moo …', 'Viele Kühe! Muh, muh, muh …'], ['A cow! Moo.', 'Eine Kuh! Muh.'], ['Six cows, six times mu', 'Sechs Kühe, sechsmal mu']),
    phrase('mi kute e mu suli', ['mu imitates a sound.', 'mu ahmt ein Geräusch nach.'], ['I heard a loud bang', 'Ich habe ein lautes Bumm gehört'], ['I heard a long story', 'Ich habe eine lange Geschichte gehört'], ['kalama describes a sound, mu imitates it', 'kalama beschreibt ein Geräusch, mu ahmt es nach']),
    phrase('ike la ilo li awen mu e mi', ['Your phone does this too.', 'Dein Handy macht das auch.'], ['Sadly, the app keeps pinging me', 'Leider piept mich die App dauernd an'], ['The app was sadly deleted', 'Die App wurde leider gelöscht'], ['ike la: unfortunately', 'ike la: leider']),
    word('kijetesantakalu', ['Ringed tail, clever paws.', 'Geringelter Schwanz, geschickte Pfoten.'], ['raccoon', 'Waschbär'], ['fish', 'Fisch'], ['It began as an April fools’ joke in 2009', '2009 begann es als Aprilscherz']),
    meanings({ taso: ['but', 'aber'], n: ['hmm', 'hmm'], mu: ['moo', 'muh'], kijetesantakalu: ['raccoon', 'Waschbär'] }),
    build('sewi li pana e mu monsuta.', ['The sky gave off a terrifying boom.', 'Der Himmel gab ein furchtbares Donnern von sich.'], 'kute'),
    build('kijetesantakalu li olin e sina.', ['The raccoon loves you.', 'Der Waschbär liebt dich.'], 'pona'),
    more,
    phrase('kijetesantakalu tonsi li lanpan ala lanpan e soko?', ['You can read even this.', 'Sogar das kannst du lesen.'], ['Does the raccoon steal mushrooms?', 'Stiehlt der Waschbär Pilze?'], ['Does the raccoon cook mushrooms?', 'Kocht der Waschbär Pilze?'], ['The non-binary raccoon, to be exact', 'Der nicht-binäre Waschbär, um genau zu sein']),
  ],
]
