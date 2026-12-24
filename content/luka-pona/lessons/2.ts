import type { Text } from '../../../src/types'
import { sign } from '../make'

const TWO: Text = ['Two signs, one after the other.', 'Zwei Gebärden hintereinander.']

export default [
  [
    sign('mi-lape', ['I sleep', 'ich schlafe'], ['you sleep', 'du schläfst'], ['First who, then what', 'Erst wer, dann was'], TWO),
    sign('sina-lape', ['you sleep', 'du schläfst'], ['I sleep', 'ich schlafe'], ['Only the first sign changed', 'Nur die erste Gebärde ist anders'], TWO),
    sign('mi-pali', ['I work', 'ich arbeite'], ['I sleep', 'ich schlafe'], ['The same order again', 'Wieder dieselbe Reihenfolge'], TWO),
    sign('toki-pona', ['talking is good', 'Reden ist gut'], ['talking is bad', 'Reden ist schlecht'], ['Also: Toki Pona. luka pona has no li', 'Auch: Toki Pona. luka pona hat kein li'], TWO),
  ],
]
