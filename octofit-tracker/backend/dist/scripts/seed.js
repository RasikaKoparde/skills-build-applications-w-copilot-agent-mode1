import mongoose from 'mongoose';
import { Activity, Leaderboard, Team, User, Workout } from '../models/index.js';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            Activity.deleteMany({}),
            Leaderboard.deleteMany({}),
            Team.deleteMany({}),
            User.deleteMany({}),
            Workout.deleteMany({}),
        ]);
        const users = await User.create([
            {
                username: 'alex.runner',
                email: 'alex.runner@mergington.edu',
                profile: { firstName: 'Alex', grade: 10, fitnessLevel: 'intermediate' },
            },
            {
                username: 'jamie.moves',
                email: 'jamie.moves@mergington.edu',
                profile: { firstName: 'Jamie', grade: 11, fitnessLevel: 'beginner' },
            },
            {
                username: 'taylor.strong',
                email: 'taylor.strong@mergington.edu',
                profile: { firstName: 'Taylor', grade: 12, fitnessLevel: 'advanced' },
            },
        ]);
        await Team.create([
            { name: 'Trail Blazers', members: [users[0]._id, users[1]._id] },
            { name: 'Power Squad', members: [users[2]._id] },
        ]);
        await Activity.create([
            { userId: users[0]._id, type: 'running', duration: 30, points: 30 },
            { userId: users[1]._id, type: 'walking', duration: 20, points: 15 },
            { userId: users[2]._id, type: 'strength training', duration: 45, points: 45 },
        ]);
        await Leaderboard.create([
            { userId: users[2]._id, points: 180, rank: 1 },
            { userId: users[0]._id, points: 150, rank: 2 },
            { userId: users[1]._id, points: 95, rank: 3 },
        ]);
        await Workout.create([
            {
                name: 'Starter Walk and Jog',
                description: 'Alternate walking and jogging to build a steady cardio habit.',
                difficulty: 'beginner',
                target: 'cardio',
            },
            {
                name: 'Core and Balance',
                description: 'A focused bodyweight routine for core stability and balance.',
                difficulty: 'intermediate',
                target: 'strength',
            },
            {
                name: 'Power Circuit',
                description: 'A challenging full-body circuit using short, intense intervals.',
                difficulty: 'advanced',
                target: 'full body',
            },
        ]);
        console.log('Database seeding complete');
        await mongoose.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
