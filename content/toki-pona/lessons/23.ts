import { build, express, meanings, phrase, word } from '../make'

export default [
  [
    word('insa', ['A dot inside a box.', 'Ein Punkt in einer Kiste.'], ['inside', 'innen'], ['outside', 'außen'], ['inside, middle, belly', 'das Innere, Mitte, Bauch']),
    word('anpa', ['A dot under a box.', 'Ein Punkt unter einer Kiste.'], ['bottom', 'unten'], ['top', 'oben'], ['bottom, below; to defeat', 'unten; besiegen']),
    word('sinpin', ['A dot in front of a wall.', 'Ein Punkt vor einer Wand.'], ['front', 'vorne'], ['back', 'hinten'], ['front, face, wall', 'vorne, Gesicht, Wand']),
    word('monsi', ['And the dot behind it.', 'Und der Punkt dahinter.'], ['back', 'hinten'], ['front', 'vorne'], ['back, behind', 'hinten, Rücken']),
    word('selo', ['It covers something.', 'Es bedeckt etwas.'], ['skin', 'Haut'], ['heart', 'Herz'], ['skin, peel, shell, bark', 'Haut, Schale, Rinde']),
    meanings({ selo: ['skin, shell', 'Haut, Schale'], insa: ['inside', 'innen'], sinpin: ['front', 'vorne'], monsi: ['back', 'hinten'] }),
    meanings({ anpa: ['bottom', 'unten'], insa: ['inside', 'innen'] }, ['anpa', 'insa', 'selo', 'monsi']),
    phrase('soweli li lon insa tomo', ['Where is the cat?', 'Wo ist die Katze?'], ['The cat is inside the house', 'Die Katze ist im Haus'], ['The cat is behind the house', 'Die Katze ist hinter dem Haus'], ['lon insa: inside', 'lon insa: im Inneren']),
  ],
  [
    phrase('soweli pi jan Ema', ['pi holds jan Ema together.', 'pi hält jan Ema zusammen.'], ['Emma’s dog', 'Emmas Hund'], ['a dog called Emma', 'ein Hund namens Emma'], ['Before a name you often need pi', 'Vor Namen braucht man oft pi']),
    phrase('soweli jan Ema', ['And without pi?', 'Und ohne pi?'], ['a human-like animal called Emma', 'ein menschliches Tier namens Emma'], ['Emma’s dog', 'Emmas Hund'], ['Without pi, Ema names the soweli', 'Ohne pi heißt das soweli Ema']),
    phrase('toki pi jan Mili', ['Whose words?', 'Wessen Worte?'], ['what Millie says', 'was Millie sagt'], ['a language called Millie', 'eine Sprache namens Millie'], ['toki jan Mili would be a language', 'toki jan Mili wäre eine Sprache']),
    phrase('selo pi kasi ni li pakala', ['selo kasi is bark. Which bark?', 'selo kasi ist Rinde. Welche?'], ['The bark of this tree is damaged', 'Die Rinde dieses Baumes ist kaputt'], ['This bark is from a tree', 'Diese Rinde ist von einem Baum'], ['pi kasi ni: of this tree', 'pi kasi ni: dieses Baumes']),
    phrase('o tawa insa pi tomo mi!', ['An invitation.', 'Eine Einladung.'], ['Come inside my house!', 'Geh in mein Haus hinein!'], ['Leave my house!', 'Verlass mein Haus!'], ['insa pi tomo mi: the inside of my house', 'insa pi tomo mi: das Innere meines Hauses']),
    phrase('sinpin pi jan Ali li pona', ['sinpin is also the face.', 'sinpin ist auch das Gesicht.'], ['Ali’s face is nice', 'Alis Gesicht ist schön'], ['Ali stands in front', 'Ali steht vorne'], ['pi jan Ali: Ali’s', 'pi jan Ali: Alis']),
    phrase('mani li lon anpa pi telo suli', ['telo suli: a lot of water.', 'telo suli: sehr viel Wasser.'], ['The treasure is on the ocean floor', 'Der Schatz liegt auf dem Meeresgrund'], ['The ship is on the ocean', 'Das Schiff ist auf dem Meer'], ['telo suli: ocean', 'telo suli: Meer']),
    express(['my bird', 'mein Vogel'], ['Do you need pi here?', 'Braucht es hier pi?'], 'waso mi', 'waso pi mi', ['After pi there are always 2 words or more', 'Nach pi stehen immer 2 Wörter oder mehr'], ['Not quite. One word needs no group.', 'Nicht ganz. Ein Wort braucht keine Gruppe.']),
  ],
  [build('selo kasi li awen e insa kasi.', ['The tree bark protects the insides of a plant.', 'Die Baumrinde beschützt das Innere der Pflanze.'], 'pi'), build('sinpin tomo li pakala.', ['The walls of a house are damaged.', 'Die Wände eines Hauses sind kaputt.'], 'pi'), build('sinpin pi tomo ni li wile e leko.', ['The wall of this house requires bricks.', 'Die Wand dieses Hauses braucht Ziegelsteine.'], 'telo'), build('waso pi jan Sunita li suwi.', ['Sunita\'s bird is cute.', 'Sunitas Vogel ist süß.'], 'e'), build('ma Pesije li lon poka pi ma Kanse.', ['Belgium is next to France.', 'Belgien liegt neben Frankreich.'], 'e'), build('akesi sina li lon monsi pi akesi mi.', ['Your frog is behind my frog.', 'Dein Frosch ist hinter meinem Frosch.'], 'e')],
  [build('kulupu pi toki pona li kama suli.', ['The Toki Pona community is growing.', 'Die Community von Toki Pona wächst.'], 'e'), build('jan pi mute seme li lon ma Masu?', ['How many people are there in Egypt?', 'Wie viele Menschen sind in Ägypten?'], 'e'), build('sina sona ala sona e jan pi ma Netelan?', ['Do you know any Dutch people?', 'Kennst du Leute aus den Niederlanden?'], 'seme'), build('lipu ni li tan jan pi nimi ala.', ['This book is by an anonymous author.', 'Dieses Buch ist von jemandem ohne Namen.'], 'e'), build('jan Ali li wile tawa tomo pi sona ma.', ['Ali wants to visit the geographical institute.', 'Ali will ins Institut für Geografie.'], 'e')],
]
