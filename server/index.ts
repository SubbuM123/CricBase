import express, {Request, Response} from 'express';
import path from 'path';
import fs from 'fs';
import MatchesRoutes from './src/routes/matchroutes';
import SeriesRoutes from './src/routes/seriesroutes';
import pool from './src/services/connection';
const app = express();
const PORT = 3007;

app.use(express.json());

// Enable CORS
app.use((req: Request, res: Response, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

// API root
app.get('/api/', (req: Request, res: Response) => {
    res.send('API of my PokeDex');
});

// DB test endpoint
app.get('/api/db-test', async (req: Request, res: Response) => {
    try {
        console.log('Testing DB connection...');
        const [rows] = await pool.query('SELECT 1 AS ok');
        console.log('DB test successful:', rows);
        res.json(rows);
    } catch (e: any) {
        console.error('DB test failed:', e);
        res.status(500).json({ error: e.message, code: e.code, errno: e.errno });
    }
});

// Mount API routes
app.use('/api/series', SeriesRoutes);
app.use('/api/matches', MatchesRoutes);

// Serve React build (if present)
// __dirname points to server folder; the client folder is a sibling next to it
const clientBuildPath = path.resolve(__dirname, '../client/build');

if (fs.existsSync(path.join(clientBuildPath, 'index.html'))) {
    app.use(express.static(clientBuildPath));

    // Catch-all: for non-API routes serve index.html so client-side routing works (Express 5 regex syntax)
    app.get(/^\/(?!api).*/, (req: Request, res: Response) => {
        res.sendFile(path.join(clientBuildPath, 'index.html'));
    });
} else {
    console.warn(`Client build not found at ${clientBuildPath}. Skipping static file serving.`);
}

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('exit', (code) => {
    console.log(`Process exiting with code: ${code}`);
});
