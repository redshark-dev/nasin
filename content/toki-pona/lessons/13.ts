import { build, meanings, phrase, word } from '../make'

export default [
  [
    word('telo', ['Two waves.', 'Zwei Wellen.'], ['water', 'Wasser'], ['stone', 'Stein'], ['water, thin liquids', 'Wasser, dünne Flüssigkeiten']),
    word('kon', ['It rises like steam.', 'Es steigt auf wie Dampf.'], ['air', 'Luft'], ['wood', 'Holz'], ['air, soul, meaning', 'Luft, Seele, Bedeutung']),
    word('kiwen', ['A cut gem.', 'Ein geschliffener Edelstein.'], ['something hard', 'etwas Hartes'], ['something soft', 'etwas Weiches'], ['stone, wood, metal', 'Stein, Holz, Metall']),
    word('ko', ['A shapeless blob.', 'Ein Klecks ohne feste Form.'], ['something soft', 'etwas Weiches'], ['something hard', 'etwas Hartes'], ['sand, clay, dough, glue', 'Sand, Ton, Teig, Kleber']),
    meanings({ kon: ['air', 'Luft'], telo: ['water', 'Wasser'], ko: ['soft solid', 'etwas Weiches'], kiwen: ['hard solid', 'etwas Hartes'] }),
    word('seli', ['Flames above a glow.', 'Flammen über einer Glut.'], ['fire', 'Feuer'], ['rain', 'Regen'], ['fire, hot, to burn, to cook', 'Feuer, heiß, brennen, kochen']),
    word('lete', ['A snowflake.', 'Eine Schneeflocke.'], ['cold', 'kalt'], ['bright', 'hell'], ['cold, coldness', 'kalt, Kälte']),
    word('sewi', ['It reaches higher and higher.', 'Es geht immer höher hinauf.'], ['sky, above', 'Himmel, oben'], ['ground', 'Boden'], ['sky; high, divine', 'Himmel; oben, heilig']),
    meanings({ seli: ['heat', 'Hitze'], lete: ['cold', 'Kälte'], sewi: ['divine', 'heilig'] }, ['seli', 'lete', 'sewi', 'kon']),
  ],
  [
    phrase('kiwen kasi', ['The hard part of a plant.', 'Das Harte an einer Pflanze.'], ['wood', 'Holz'], ['fruit', 'Obst'], ['kiwen tells how it feels, not what it is', 'kiwen sagt, wie es sich anfühlt, nicht, was es ist']),
    phrase('ko lete', ['Soft and cold.', 'Weich und kalt.'], ['snow', 'Schnee'], ['iron', 'Eisen'], ['Or ice cream. The situation decides.', 'Oder Eis. Die Situation entscheidet.']),
    phrase('telo nasa', ['A liquid that makes you silly.', 'Eine Flüssigkeit, die albern macht.'], ['alcohol', 'Alkohol'], ['tea', 'Tee'], ['nasa: strange, silly, drunk', 'nasa: seltsam, albern, betrunken']),
    phrase('kon sewi', ['kon: what you cannot see.', 'kon: das, was man nicht sieht.'], ['divine spirit', 'göttlicher Geist'], ['bad air', 'schlechte Luft'], ['sewi: above us and out of reach', 'sewi: über uns und unerreichbar']),
    phrase('telo li kama tan sewi', ['Water comes from above.', 'Wasser kommt von oben.'], ['It is raining', 'Es regnet'], ['The sky is blue', 'Der Himmel ist blau'], ['Translations only hint at what a word covers', 'Übersetzungen deuten nur an, was ein Wort umfasst']),
    phrase('seli li moku e kiwen kasi', ['Can fire eat?', 'Kann Feuer essen?'], ['The fire burned the wood', 'Das Feuer hat das Holz verbrannt'], ['Someone cooks a plant', 'Jemand kocht eine Pflanze'], ['moku: to consume', 'moku: verzehren']),
    phrase('lete li awen e moku', ['awen with an e.', 'awen mit einem e.'], ['Coldness preserves the food', 'Kälte hält das Essen frisch'], ['The food stays cold', 'Das Essen bleibt kalt'], ['awen e: to protect, to preserve', 'awen e: schützen, bewahren']),
    phrase('o kama sona e kon toki!', ['The air of speech?', 'Die Luft der Sprache?'], ['Learn the meaning of the speech!', 'Lerne, was die Rede bedeutet!'], ['Learn to breathe!', 'Lerne zu atmen!'], ['kon: also meaning', 'kon: auch Bedeutung']),
  ],
  [build('lon sewi', ['in the sky', 'im Himmel']), build('ma lete', ['a cold land', 'ein kaltes Land']), build('sona kiwen', ['geology', 'Geologie']), build('sewi li pana e telo lete.', ['The sky gives off cold water.', 'Der Himmel schüttet kaltes Wasser aus.'], 'seli'), build('telo suwi li pona tawa ona.', ['She likes sweet water.', 'Süßes Wasser schmeckt ihr.'], 'suli'), build('ko li ken kama kiwen.', ['Clay may harden.', 'Ton kann hart werden.'], 'kon'), build('o telo e len sina!', ['Please wash your clothes!', 'Wasche bitte deine Kleidung!'], 'lete')],
  [build('o kama sona e kon nimi!', ['Learn the meaning of the word!', 'Lerne die Bedeutung des Wortes!'], 'ko'), build('jan Milana li kama sona e lipu sewi.', ['Milana studies the holy book.', 'Milana studiert das heilige Buch.'], 'suwi'), build('ma Sumi li ma lete.', ['Finland is a cold country.', 'Finnland ist ein kaltes Land.'], 'e'), build('sewi o awen e sina!', ['May the divine protect you!', 'Möge das Göttliche dich beschützen!'], 'ken'), build('telo li kama kiwen tan lete.', ['The water froze because of the cold.', 'Wegen der Kälte ist das Wasser gefroren.'], 'e'), build('jan kalama li pana wawa e kon.', ['The singing person forcefully breathes out air.', 'Die singende Person atmet kräftig aus.'], 'tan'), build('lipu ike ni o seli!', ['This vile manuscript shall burn!', 'Dieses abscheuliche Manuskript soll verbrennen!'], 'li', ['lipu ni ike o seli!'])],
]
