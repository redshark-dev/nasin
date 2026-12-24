import { again, sign } from '../make'

export default [
  [
    sign('mi', ['I', 'ich'], ['you', 'du'], ['You point at yourself', 'Man zeigt auf sich selbst']),
    sign('sina', ['you', 'du'], ['I', 'ich'], ['You point at the other person', 'Man zeigt auf sein Gegenüber']),
    sign('ona', ['he, she, it', 'er, sie, es'], ['we', 'wir'], ['You point to the side', 'Man zeigt zur Seite']),
    sign('ni', ['this', 'das hier'], ['above', 'oben'], ['You point down', 'Man zeigt nach unten']),
    again('ona', ['he, she, it', 'er, sie, es'], ['this', 'das hier']),
    again('mi', ['I', 'ich'], ['this', 'das hier']),
  ],
  [
    sign('lape', ['to sleep', 'schlafen'], ['to hear', 'hören'], ['The head rests on the hand', 'Der Kopf ruht auf der Hand']),
    sign('pali', ['to work', 'arbeiten'], ['to eat', 'essen'], ['A fist taps on the other hand', 'Eine Faust klopft auf die andere Hand']),
    sign('toki', ['to talk', 'reden'], ['to swim', 'schwimmen'], ['Something goes from one person to another', 'Etwas geht von einer Person zur anderen']),
    again('pali', ['to work', 'arbeiten'], ['to talk', 'reden']),
    again('lape', ['to sleep', 'schlafen'], ['to work', 'arbeiten']),
  ],
  [
    sign('pona', ['good', 'gut'], ['one', 'eins'], ['Thumbs up', 'Daumen hoch']),
    sign('ike', ['bad', 'schlecht'], ['big', 'groß'], ['The opposite of good', 'Das Gegenteil von gut']),
    sign('ala', ['not', 'nicht'], ['good', 'gut'], ['The hand lies on the other shoulder', 'Die Hand liegt an der anderen Schulter']),
    again('ike', ['bad', 'schlecht'], ['not', 'nicht']),
    again('ala', ['not', 'nicht'], ['bad', 'schlecht']),
  ],
]
