import { Hono } from 'hono'
import { renderer } from './renderer'
import { Showcase } from './showcase'
import { RoleSchema } from '@ummah/schemas'

const app = new Hono()

app.use(renderer)

// Phase 2 deliverable: the design-system component gallery (Storybook-equivalent).
app.get('/', (c) => c.render(<Showcase />))

// Phase 1 wiring proof retained: shared @ummah/schemas resolves at build time.
app.get('/api/roles', (c) => c.json({ ok: true, roles: RoleSchema.options }))

export default app
