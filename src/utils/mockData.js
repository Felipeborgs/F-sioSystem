// ─── Pacientes ───────────────────────────────────────────────────────────────
export const patients = [
  { id: 1, name: 'Maria Silva',     age: 42, phone: '(85) 99111-2233', email: 'maria@email.com',  condition: 'Ortopedia – Joelho',     status: 'ativo',   sessions: 12, since: '2024-03-10' },
  { id: 2, name: 'João Ferreira',   age: 58, phone: '(85) 98222-3344', email: 'joao@email.com',   condition: 'Coluna Lombar',          status: 'ativo',   sessions: 8,  since: '2024-05-01' },
  { id: 3, name: 'Ana Rodrigues',   age: 35, phone: '(85) 97333-4455', email: 'ana@email.com',    condition: 'Neurológico',            status: 'inativo', sessions: 20, since: '2023-11-15' },
  { id: 4, name: 'Pedro Alves',     age: 47, phone: '(85) 96444-5566', email: 'pedro@email.com',  condition: 'Pós-op – Ombro',        status: 'ativo',   sessions: 5,  since: '2024-07-20' },
  { id: 5, name: 'Carla Mendes',    age: 29, phone: '(85) 95555-6677', email: 'carla@email.com',  condition: 'Neurológico',            status: 'ativo',   sessions: 15, since: '2024-01-08' },
  { id: 6, name: 'Roberto Lima',    age: 63, phone: '(85) 94666-7788', email: 'roberto@email.com', condition: 'Ortopedia – Quadril',   status: 'ativo',   sessions: 3,  since: '2024-08-12' },
  { id: 7, name: 'Fernanda Costa',  age: 51, phone: '(85) 93777-8899', email: 'fernanda@email.com', condition: 'Coluna Cervical',      status: 'inativo', sessions: 30, since: '2023-06-20' },
]

// ─── Agenda ──────────────────────────────────────────────────────────────────
export const appointments = [
  { id: 1, patientId: 1, patientName: 'Maria Silva',    time: '08:00', date: '2026-05-20', duration: 50, type: 'Reabilitação joelho', status: 'confirmado' },
  { id: 2, patientId: 2, patientName: 'João Ferreira',  time: '09:30', date: '2026-05-20', duration: 50, type: 'Coluna lombar',       status: 'pendente'   },
  { id: 3, patientId: 3, patientName: 'Ana Rodrigues',  time: '11:00', date: '2026-05-20', duration: 50, type: '1ª consulta',        status: 'novo'       },
  { id: 4, patientId: 4, patientName: 'Pedro Alves',    time: '14:00', date: '2026-05-20', duration: 50, type: 'Pós-op ombro',       status: 'confirmado' },
  { id: 5, patientId: 5, patientName: 'Carla Mendes',   time: '16:00', date: '2026-05-20', duration: 50, type: 'Neurológico',        status: 'pendente'   },
  { id: 6, patientId: 1, patientName: 'Maria Silva',    time: '08:00', date: '2026-05-21', duration: 50, type: 'Reabilitação joelho', status: 'pendente'  },
  { id: 7, patientId: 6, patientName: 'Roberto Lima',   time: '10:30', date: '2026-05-21', duration: 50, type: 'Ortopedia quadril',  status: 'confirmado' },
]

// ─── Financeiro ──────────────────────────────────────────────────────────────
export const payments = [
  { id: 1, patientId: 1, patientName: 'Maria Silva',   date: '2026-05-20', amount: 150, status: 'pago',     method: 'Pix'       },
  { id: 2, patientId: 4, patientName: 'Pedro Alves',   date: '2026-05-19', amount: 200, status: 'pendente', method: '-'         },
  { id: 3, patientId: 5, patientName: 'Carla Mendes',  date: '2026-05-18', amount: 180, status: 'pago',     method: 'Cartão'    },
  { id: 4, patientId: 2, patientName: 'João Ferreira', date: '2026-05-17', amount: 150, status: 'pendente', method: '-'         },
  { id: 5, patientId: 3, patientName: 'Ana Rodrigues', date: '2026-05-15', amount: 250, status: 'pago',     method: 'Dinheiro'  },
  { id: 6, patientId: 6, patientName: 'Roberto Lima',  date: '2026-05-14', amount: 150, status: 'pago',     method: 'Pix'       },
  { id: 7, patientId: 7, patientName: 'Fernanda Costa',date: '2026-05-12', amount: 180, status: 'pendente', method: '-'         },
]

// ─── KPIs para o Dashboard ───────────────────────────────────────────────────
export const monthlyRevenue = [
  { month: 'Dez', value: 4800 },
  { month: 'Jan', value: 5200 },
  { month: 'Fev', value: 6100 },
  { month: 'Mar', value: 5800 },
  { month: 'Abr', value: 7200 },
  { month: 'Mai', value: 8400 },
]

export const sessionTypes = [
  { name: 'Ortopédica',   value: 45 },
  { name: 'Neurológica',  value: 25 },
  { name: 'Pós-operatório', value: 20 },
  { name: 'Outros',       value: 10 },
]
