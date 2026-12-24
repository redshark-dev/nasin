import type { Name, Text } from '../../src/types'

const list: [line: string, part: string, means: Text][] = [
  ['jan Nowa', '7b', ['Noah', 'Noah']],
  ['jan Ema', '7b', ['Emma', 'Emma']],
  ['ma Tosi', '7b', ['Germany', 'Deutschland']],
  ['toki Kanse', '7b', ['French', 'Französisch']],
  ['ma tomo Loma', '7b', ['the city of Rome', 'die Stadt Rom']],
  ['jan Nina', '7b', ['Nina', 'Nina']],
  ['jan Kenta', '7c', ['Kenta', 'Kenta']],
  ['jan Maja', '7c', ['Maya', 'Maya']],
  ['jan Iman', '7c', ['Iman', 'Iman']],
  ['ma tomo Towano', '7c', ['the city of Toronto', 'die Stadt Toronto']],
  ['jan Sunita', '7d', ['Sunita', 'Sunita']],
  ['ma Nijon', '7d', ['Japan', 'Japan']],
  ['jan Mili', '8c', ['Millie', 'Millie']],
  ['ma Kanse', '8c', ['France', 'Frankreich']],
  ['ma Kanata', '8d', ['Canada', 'Kanada']],
  ['ma Mewika', '8d', ['the United States', 'die USA']],
  ['ma Sonko', '9c', ['China', 'China']],
  ['ma Elopa', '14c', ['Europe', 'Europa']],
  ['ma Italija', '17b', ['Italy', 'Italien']],
]

export const names: Name[] = list.map(([line, part, means]) => ({ line, part, means }))
