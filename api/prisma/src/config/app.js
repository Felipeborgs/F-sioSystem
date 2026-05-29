const cors = require('cors')

const authRoutes = require('./routes/auth.routes')
const pacienteRoutes = require('./routes/paciente.routes')
const sessaoRoutes = require('./routes/sessao.routes')
const pagamentoRoutes = require('./routes/pagamento.routes')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/auth', authRoutes)
app.use('/pacientes', pacienteRoutes)
app.use('/sessoes', sessaoRoutes)
app.use('/pagamentos', pagamentoRoutes)

module.exports = app