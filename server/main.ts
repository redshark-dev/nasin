import { partner } from '../content/toki-pona/partner.ts'
import { ask } from './ask.ts'
import { createService } from './service.ts'

const port = Number(process.env.PORT ?? 4190)
createService({ 'toki-pona': partner }, ask).listen(port, '127.0.0.1', () => console.log(`The chat listens on port ${port}.`))
