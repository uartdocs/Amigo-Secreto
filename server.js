const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const app = express();
const PORT = process.env.PORT || 3000;

// Supabase configuration - uses environment variables
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

let supabase = null;
let useSupabase = false;

if (SUPABASE_URL && SUPABASE_ANON_KEY) {
  supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  useSupabase = true;
  console.log('Supabase connected');
} else {
  console.log('Supabase not configured, using in-memory storage');
}

// Enable CORS for all routes
app.use(cors());
app.use(express.json());

// Default embedded data (same as in the HTML file)
const DEFAULT_DATA = [
  {"cod": "4287", "nome": "ABNER", "aut": true, "papel": true, "sorteou": true, "msg": false, "presente": true, "tirou": "4239", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4280", "nome": "ALICE", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4086", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4207", "nome": "ANA VITÓRIA", "aut": false, "papel": true, "sorteou": true, "msg": false, "presente": false, "tirou": "4120", "grupo": false, "entregou": false, "pegou": false},
  {"cod": "3860", "nome": "APOLO", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4198", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4181", "nome": "BEATRIZ EMANUELLY", "aut": false, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4274", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4086", "nome": "BEATRIZ MONTEIRO", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4280", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4060", "nome": "CALEBE", "aut": false, "papel": true, "sorteou": true, "msg": false, "presente": false, "tirou": "4240", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4232", "nome": "CARLOS EDUARDO", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4189", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4076", "nome": "DAVI", "aut": false, "papel": true, "sorteou": true, "msg": false, "presente": false, "tirou": "4164", "grupo": false, "entregou": false, "pegou": false},
  {"cod": "4225", "nome": "DAVI WILSON", "aut": false, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "3860", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4276", "nome": "DHOMINNYKE", "aut": true, "papel": true, "sorteou": true, "msg": false, "presente": false, "tirou": "4264", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4241", "nome": "EDUARDA", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4222", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "2", "nome": "EDUARDO", "aut": true, "papel": true, "sorteou": true, "msg": false, "presente": false, "tirou": "4177", "grupo": false, "entregou": false, "pegou": false},
  {"cod": "4222", "nome": "EMANUELE", "aut": true, "papel": true, "sorteou": true, "msg": false, "presente": false, "tirou": "4241", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4122", "nome": "ENZO GABRIEL", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4116", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4235", "nome": "FELIPE MORAES", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4298", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4123", "nome": "GABRIEL VIEIRA", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4260", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "2403", "nome": "GABRIEL ZANATTA", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4301", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4292", "nome": "ISABELLY", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4103", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4170", "nome": "ISSAM", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4292", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4116", "nome": "JOAQUIM", "aut": false, "papel": true, "sorteou": true, "msg": false, "presente": false, "tirou": "4152", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4147", "nome": "JOÃO FELIPE", "aut": false, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4060", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4260", "nome": "JOÃO MIGUEL", "aut": false, "papel": true, "sorteou": true, "msg": false, "presente": false, "tirou": "4170", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4236", "nome": "JOÃO MIGUEL CASTRO", "aut": false, "papel": true, "sorteou": true, "msg": false, "presente": false, "tirou": "4287", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4103", "nome": "JULIA FEO", "aut": false, "papel": true, "sorteou": true, "msg": false, "presente": false, "tirou": "K", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "1", "nome": "KATIUCIA", "aut": true, "papel": true, "sorteou": true, "msg": false, "presente": false, "tirou": "", "grupo": false, "entregou": false, "pegou": false},
  {"cod": "4274", "nome": "LORENA", "aut": false, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4083", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4239", "nome": "LORENZO TEIXEIRA", "aut": false, "papel": true, "sorteou": true, "msg": false, "presente": false, "tirou": "4267", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4240", "nome": "LUCAS", "aut": false, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4123", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4177", "nome": "LUIZ FELIPE", "aut": false, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4147", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "3821", "nome": "MARCO GABRIEL", "aut": true, "papel": true, "sorteou": true, "msg": false, "presente": false, "tirou": "4076", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4198", "nome": "MARIA CLARA", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4207", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4083", "nome": "MARIA LUIZA", "aut": false, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "3821", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4044", "nome": "MARIA VITORIA", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4452", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4164", "nome": "MATEUS HENRIQUE", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4044", "grupo": false, "entregou": false, "pegou": false},
  {"cod": "4298", "nome": "MIGUEL FELIPE DE OLIVEIRA", "aut": false, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4236", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4209", "nome": "MIGUEL HENRIQUE", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": true, "tirou": "4232", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4144", "nome": "NATHALIA", "aut": false, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4269", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4250", "nome": "NICOLAS", "aut": false, "papel": true, "sorteou": true, "msg": false, "presente": false, "tirou": "4144", "grupo": false, "entregou": false, "pegou": false},
  {"cod": "4267", "nome": "RENAN PIETRO", "aut": false, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4276", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4152", "nome": "THIAGO", "aut": false, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4209", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4269", "nome": "VALENTINA", "aut": false, "papel": true, "sorteou": true, "msg": false, "presente": false, "tirou": "4250", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4189", "nome": "VICTOR RIBEIRO", "aut": true, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4181", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4264", "nome": "YAGO", "aut": false, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4235", "grupo": true, "entregou": false, "pegou": false},
  {"cod": "4120", "nome": "YURI", "aut": false, "papel": true, "sorteou": true, "msg": true, "presente": false, "tirou": "4122", "grupo": true, "entregou": false, "pegou": false}
];

// In-memory fallback
let memoryData = DEFAULT_DATA;

// Supabase helpers
async function initSupabaseTable() {
  if (!useSupabase) return;

  try {
    // Create table if not exists (using raw SQL via rpc or just try to select)
    const { error } = await supabase
      .from('amigo_secreto')
      .select('cod')
      .limit(1);

    if (error && error.code === '42P01') {
      // Table doesn't exist, we'll need to create it via Supabase dashboard
      console.log('Table amigo_secreto does not exist. Please create it in Supabase dashboard.');
      useSupabase = false;
    } else if (error) {
      console.error('Supabase connection error:', error.message);
      useSupabase = false;
    }
  } catch (err) {
    console.error('Supabase init error:', err.message);
    useSupabase = false;
  }
}

async function loadFromSupabase() {
  if (!useSupabase) return memoryData;

  try {
    const { data, error } = await supabase
      .from('amigo_secreto')
      .select('*')
      .order('nome');

    if (error) throw error;
    if (data && data.length > 0) {
      memoryData = data.map(row => ({
        cod: row.cod,
        nome: row.nome,
        aut: row.aut,
        papel: row.papel,
        sorteou: row.sorteou,
        msg: row.msg,
        presente: row.presente,
        tirou: row.tirou,
        grupo: row.grupo,
        entregou: row.entregou,
        pegou: row.pegou
      }));
      console.log(`Loaded ${memoryData.length} records from Supabase`);
    }
    return memoryData;
  } catch (err) {
    console.error('Error loading from Supabase:', err.message);
    return memoryData;
  }
}

async function saveToSupabase(data) {
  if (!useSupabase) {
    memoryData = data;
    return true;
  }

  try {
    // Upsert all records
    const records = data.map(item => ({
      cod: item.cod,
      nome: item.nome,
      aut: item.aut,
      papel: item.papel,
      sorteou: item.sorteou,
      msg: item.msg,
      presente: item.presente,
      tirou: item.tirou,
      grupo: item.grupo,
      entregou: item.entregou,
      pegou: item.pegou
    }));

    const { error } = await supabase
      .from('amigo_secreto')
      .upsert(records, { onConflict: 'cod' });

    if (error) throw error;

    memoryData = data;
    console.log(`Saved ${data.length} records to Supabase`);
    return true;
  } catch (err) {
    console.error('Error saving to Supabase:', err.message);
    memoryData = data; // Fallback to memory
    return false;
  }
}

// Initialize Supabase on startup
loadFromSupabase().then(() => initSupabaseTable());

// API Routes

// Get all data
app.get('/api/data', async (req, res) => {
  await loadFromSupabase();
  res.json(memoryData);
});

// Save data - accepts both array and single object
app.post('/api/data', async (req, res) => {
  const data = Array.isArray(req.body) ? req.body : [req.body];
  const success = await saveToSupabase(data);
  res.json({ success });
});

// Get a single record by code
app.get('/api/data/:cod', async (req, res) => {
  await loadFromSupabase();
  const record = memoryData.find(d => d.cod === req.params.cod);
  if (record) {
    res.json(record);
  } else {
    res.status(404).json({ error: 'Record not found' });
  }
});

// Update a record
app.patch('/api/data/:cod', async (req, res) => {
  await loadFromSupabase();
  const index = memoryData.findIndex(d => d.cod === req.params.cod);
  if (index !== -1) {
    memoryData[index] = { ...memoryData[index], ...req.body };
    await saveToSupabase(memoryData);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Record not found' });
  }
});

// Delete a record
app.delete('/api/data/:cod', async (req, res) => {
  await loadFromSupabase();
  const index = memoryData.findIndex(d => d.cod === req.params.cod);
  if (index !== -1) {
    memoryData.splice(index, 1);
    await saveToSupabase(memoryData);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Record not found' });
  }
});

// Serve the HTML file - works for both local and Vercel
app.get('/', (req, res) => {
  const htmlPath = path.join(__dirname, 'Amigo Secreto – Controle.html');
  if (fs.existsSync(htmlPath)) {
    res.sendFile(htmlPath);
  } else {
    res.status(404).send('HTML file not found');
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', supabase: useSupabase });
});

// For local development
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log('Acesse o app no navegador e use a URL: http://localhost:3000');
  });
}

// Export for Vercel
module.exports = app;