const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());

const db = mysql.createConnection({
    host: '192.168.31.13',
    port: '3306',
    user: 'station',
    password: 'uO7RJH9RWWeG3dS1KijG',
    database: 'meteo'
});

db.connect((err) => {
    if(err) { console.error('❌ Error de conexión:', err); return; }
    console.log('✅ Conectado a MySQL');
})

app.get('/api/station/summary', (req, res) => {
    console.log('💡 Summary requested');
    db.query('SELECT enviroment_temperature, relative_humidity FROM weather_log ORDER BY `timestamp` DESC LIMIT 1', (error, results) => {
        if(error) { return res.status(500).json({ error })} 
        console.log('✅ Done');
        res.json(results)
    })
})

app.get('/api/station/getCurrentLog', (req, res) => {
    console.log('💡 Current log requested');
    db.query('SELECT * FROM weather_log ORDER BY `timestamp` DESC LIMIT 1', (error, results) => {
        if(error) { return res.status(500).json({ error })} 
        console.log('✅ Done');
        res.json(results)
    })
})

app.listen(PORT, () => { console.log(`🚀 Server running at http://localhost:${PORT}`); })