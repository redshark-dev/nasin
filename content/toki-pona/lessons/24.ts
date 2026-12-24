import { build, meanings, phrase, word } from '../make'

export default [
  [
    word('lawa', ['A head with a cap.', 'Ein Kopf mit einer Mütze.'], ['head', 'Kopf'], ['foot', 'Fuß'], ['head; to lead', 'Kopf; führen']),
    word('kute', ['It is on both sides of your head.', 'Es sitzt links und rechts am Kopf.'], ['ear', 'Ohr'], ['nose', 'Nase'], ['ear; to hear, to listen', 'Ohr; hören']),
    word('uta', ['An open mouth.', 'Ein offener Mund.'], ['mouth', 'Mund'], ['eye', 'Auge'], ['mouth, lips; to kiss, to bite', 'Mund, Lippen; küssen, beißen']),
    word('luka', ['A thumb and a palm.', 'Ein Daumen und eine Handfläche.'], ['hand', 'Hand'], ['head', 'Kopf'], ['hand, arm; to touch', 'Hand, Arm; berühren']),
    word('noka', ['It ends in a shoe.', 'Es endet in einem Schuh.'], ['leg', 'Bein'], ['arm', 'Arm'], ['foot, leg', 'Fuß, Bein']),
    meanings({ luka: ['hand', 'Hand'], noka: ['foot', 'Fuß'], lawa: ['head', 'Kopf'], kute: ['ear', 'Ohr'] }),
    meanings({ uta: ['mouth', 'Mund'], kute: ['ear', 'Ohr'] }, ['uta', 'kute', 'lawa', 'luka']),
  ],
  [
    word('sijelo', ['Shoulders and a chest.', 'Schultern und eine Brust.'], ['body', 'Körper'], ['house', 'Haus'], ['the whole body', 'der ganze Körper']),
    word('nena', ['Something sticks up.', 'Etwas ragt heraus.'], ['bump, hill', 'Hügel'], ['hole', 'Loch'], ['hill, nose, breast', 'Hügel, Nase, Brust']),
    word('palisa', ['Long and stiff.', 'Lang und steif.'], ['stick', 'Stock'], ['ball', 'Ball'], ['branch, rod: long hard things', 'Ast, Stange: Langes und Hartes']),
    word('linja', ['Long and bendy.', 'Lang und biegsam.'], ['string', 'Schnur'], ['stone', 'Stein'], ['string, rope, hair', 'Schnur, Seil, Haar']),
    meanings({ sijelo: ['body', 'Körper'], nena: ['bump', 'Hügel'], palisa: ['rod', 'Stange'], linja: ['rope', 'Seil'] }),
    phrase('mi wile suli e linja lawa mi', ['The strings on my head.', 'Die Schnüre auf meinem Kopf.'], ['I want to grow out my hair', 'Ich will meine Haare wachsen lassen'], ['I want a bigger hat', 'Ich will einen größeren Hut'], ['linja lawa: hair', 'linja lawa: Haare']),
    phrase('jan lawa mi li kute e toki ike mi', ['The head leads.', 'Der Kopf führt.'], ['My boss heard my bad words', 'Mein Chef hat meine Schimpfworte gehört'], ['My head hurts from the noise', 'Mein Kopf tut weh vom Lärm'], ['jan lawa: leader, boss', 'jan lawa: Chef oder Chefin']),
    phrase('ilo lukin li pana e sitelen ante', ['A tool for looking.', 'Ein Gerät zum Schauen.'], ['The mirror shows a flipped image', 'Der Spiegel zeigt ein umgedrehtes Bild'], ['The camera is broken', 'Die Kamera ist kaputt'], ['ilo lukin: mirror, glasses, camera', 'ilo lukin: Spiegel, Brille, Kamera']),
    phrase('sijelo mi li wile e lape', ['What does the body need?', 'Was braucht der Körper?'], ['My body needs rest', 'Mein Körper braucht Ruhe'], ['My body is strong', 'Mein Körper ist stark'], ['lape as a thing: sleep, rest', 'lape als Ding: Schlaf, Ruhe']),
    phrase('palisa luka mi li suli', ['The sticks on my hand.', 'Die Stöcke an meiner Hand.'], ['My fingers are long', 'Meine Finger sind lang'], ['My arms are tired', 'Meine Arme sind müde'], ['palisa luka: finger, palisa noka: toe', 'palisa luka: Finger, palisa noka: Zeh']),
  ],
  [build('lawa mi li pakala.', ['I have a headache.', 'Ich habe Kopfschmerzen.'], 'kala', ['mi pakala lawa.']), build('sina kute. mi lawa.', ['You obey. I command.', 'Du gehorchst. Ich befehle.'], 'luka'), build('namako li seli tawa uta mi.', ['Spice feels hot to my mouth.', 'Gewürz fühlt sich in meinem Mund heiß an.'], 'e'), build('o luka e soweli suwi!', ['Please pet the lovely dog!', 'Bitte streichle den süßen Hund!'], 'sewi'), build('nena li lon ala lon ma Netelan?', ['Are there hills in the Netherlands?', 'Gibt es Hügel in den Niederlanden?'], 'e'), build('misikeke li pona e sijelo ona.', ['Medicine heals her body.', 'Medizin heilt ihren Körper.'], 'pi'), build('linja lawa ona li pona tawa luka.', ['Her hair is nice to the touch.', 'Ihre Haare fühlen sich schön an.'], 'e', ['linja ona li pona tawa luka.'])],
  [build('mi kute e kalama lili.', ['I heard a faint sound.', 'Ich habe ein leises Geräusch gehört.'], 'li'), build('waso li ken ala ken tawa kepeken luka?', ['Can birds fly using wings?', 'Können Vögel mit Flügeln fliegen?'], 'seme'), build('jan Ana li wile lawa e ma Tosi.', ['Anna wants to lead Germany.', 'Anna will Deutschland regieren.'], 'jan'), build('nena kiwen li sama nena pi sinpin mi.', ['The mountain is similar to the nose on my face.', 'Der Berg ähnelt der Nase in meinem Gesicht.'], 'e'), build('jan pi mani mute li kute ala e jan pi mani lili.', ['Rich people do not listen to poor people.', 'Reiche Leute hören nicht auf arme Leute.'], 'seme')],
]
