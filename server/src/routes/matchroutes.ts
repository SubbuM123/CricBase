import {Router, Request, Response} from 'express';
import{
    getAllMatches,
    getMatchById,
    getMatchesByTeam,
    getMatchesByFormat,
    getMatchesByVenue,
    getMatchesBySeries,
    getMatchesByDateRange,
    getMatchesByPOTM,
    createMatch,
    updateMatch,
    deleteMatch
} from '../services/database';

import {Matches} from '../models/matches';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
    if (!req.query.search) {

        try {
            const allMatches: Matches[] = await getAllMatches();
            res.status(200).json(allMatches);
        } catch (error) {
            res.status(500).json({message: 'Error Fetching Matches'});
        }  
    } else {
        const query = req.query.search as string;
        try {
            const match = await getMatchById(query);
            res.status(200).json(match);
        } catch (error) {
            res.status(500).json({message: 'Error Fetching Match by ID'});
        }
    }
});


router.get('/:id', async (req: Request, res: Response) => {
    const id = req.params.id;
    try {
        const match = await getMatchById(id);
        if (match) {
            res.status(200).json(match);
        } else {
            res.status(404).json({message: `No Match with ID ${id}`});
        }
    } 
    catch (error) {
        res.status(500).json({message: 'Error Fetching Match by ID'});
    }

});

// Create a new match
router.post('/', async (req: Request, res: Response) => {
    try {
        const body = req.body;
        if (!body || !body.MatchID) {
            return res.status(400).json({ message: 'MatchID is required' });
        }
        const created = await createMatch(body as any);
        res.status(201).json(created);
    } catch (error: any) {
        res.status(500).json({ message: 'Error Creating Match', error: error.message });
    }
});

// Update a match by ID (partial updates supported)
router.put('/:id', async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const updates = req.body || {};
        const updated = await updateMatch(id, updates);
        if (!updated) return res.status(404).json({ message: `No Match with ID ${id}` });
        res.status(200).json(updated);
    } catch (error: any) {
        res.status(500).json({ message: 'Error Updating Match', error: error.message });
    }
});

// Delete a match by ID
router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const ok = await deleteMatch(id);
        if (!ok) return res.status(404).json({ message: `No Match with ID ${id}` });
        res.status(200).json({ message: `Match ${id} deleted` });
    } catch (error: any) {
        res.status(500).json({ message: 'Error Deleting Match', error: error.message });
    }
});

export default router; 