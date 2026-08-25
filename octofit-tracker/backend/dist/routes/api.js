import { Router } from 'express';
import { Activity, Leaderboard, Team, User, Workout } from '../models/index.js';
const router = Router();
function registerCollectionRoutes(path, model) {
    router.get(path, async (_request, response, next) => {
        try {
            response.json(await model.find().lean());
        }
        catch (error) {
            next(error);
        }
    });
    router.post(path, async (request, response, next) => {
        try {
            const document = await model.create(request.body);
            response.status(201).json(document);
        }
        catch (error) {
            next(error);
        }
    });
}
registerCollectionRoutes('/users', User);
registerCollectionRoutes('/teams', Team);
registerCollectionRoutes('/activities', Activity);
registerCollectionRoutes('/leaderboard', Leaderboard);
registerCollectionRoutes('/workouts', Workout);
export default router;
