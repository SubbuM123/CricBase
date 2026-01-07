import {Router, Request, Response} from 'express';
import {getAllMatches, getMatchById, getMatchesByTeam, getMatchesByFormat, getMatchesByVenue, getMatchesBySeries, getMatchesByDateRange, getMatchesByPOTM} from '../services/database';
import {getAllSeries, getSeriesById, createSeries, updateSeries, deleteSeries, getUpsetsData, getIndiasWinPercentage, getHomeFieldAdvantage, getNumAwards} from '../services/database';

import {Matches} from '../models/matches';
import { Series } from "../models/series";

const router = Router();

router.get('/adv-stats/upsets', async (req: Request, res: Response) => {
    try {
        const upsets = await getUpsetsData();
        res.status(200).json(upsets);
    } catch (error) {
        res.status(500).json({message: 'Error Fetching Upsets Data'});
    }
});

router.get('/adv-stats/india-win-percentage', async (req: Request, res: Response) => {
    try {
        const data = await getIndiasWinPercentage();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message: 'Error Fetching Indias Win Percentage Data'});
    }
});

router.get('/', async (req: Request, res: Response) => {
    try {
        const allSeries: Series[] = await getAllSeries();
        res.status(200).json(allSeries);
    } catch (error) {
        res.status(500).json({message: 'Error Fetching Matches'});
    }  
});


router.get('/:id', async (req: Request, res: Response) => {
    const id = req.params.id;
    try {
        const series = await getSeriesById(id);
        if (series) {
            res.status(200).json(series);
        } else {
            res.status(404).json({message: `No Series with ID ${id}`});
        }
    } 
    catch (error) {
        res.status(500).json({message: 'Error Fetching Series by ID'});
    }
});

router.post('/', async (req: Request, res: Response) => {
    const newSeries: Series = req.body;
    try {
        const createdSeries = await createSeries(newSeries);
        res.status(201).json(createdSeries);
    } catch (error: any) {
        res.status(500).json({message: 'Error Creating Series', error: error.message});
    }
});

router.put('/:id', async (req: Request, res: Response) => {
    const id = req.params.id;
    const updates = req.body || {};
    try {
        const result = await updateSeries(id, updates);
        if (result) {
            res.status(200).json(result);
        } else {
            res.status(404).json({message: `No Series with ID ${id}`});
        }
    } catch (error: any) {
        res.status(500).json({message: 'Error Updating Series', error: error.message});
    }
});

router.delete('/:id', async (req: Request, res: Response) => {
    const id = req.params.id;
    try {
        // Assuming deleteSeries is a function to delete a series from the database
        const result = await deleteSeries(id);
        if (result) {
            res.status(200).json({message: `Series with ID ${id} deleted successfully`});
        } else {
            res.status(404).json({message: `No Series with ID ${id}`});
        }           
    } catch (error) {
        res.status(500).json({message: 'Error Deleting Series'});
    }
});

router.get('/adv-stats/home-field-advantage', async (req: Request, res: Response) => {
    try {
        const homeTeam = req.query.team as string;
        if (!homeTeam) {
            return res.status(400).json({message: 'Home team name is required'});
        }
        const data = await getHomeFieldAdvantage(homeTeam);
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message: 'Error Fetching Home Field Advantage Data'});
    }
});

router.get('/adv-stats/num-awards', async (req: Request, res: Response) => {
    try {
        const homeTeam = req.query.team as string;
        if (!homeTeam) {
            return res.status(400).json({message: 'Home team name is required'});
        }
        const data = await getNumAwards(homeTeam);
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message: 'Error Fetching Num Awards Data'});
    }
});

export default router;