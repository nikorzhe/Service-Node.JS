import request from 'supertest';
import express from 'express';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import reviewRouter from '../review/Review.router';
import { Review } from './ReviewModel';
import * as bookService from '../book/Book.service';

jest.mock('../book/Book.service');

const app = express();
app.use(express.json());
app.use('/api', reviewRouter);

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

afterEach(async () => {
    await Review.deleteMany({});
    jest.clearAllMocks();
});


describe('Review API Integration Tests', () => {
    it('POST /api/review', async () => {
        (bookService.checkBookExists as jest.Mock).mockResolvedValue(true);

        const response = await request(app)
            .post('/api/review')
            .send({
                bookId: '4',
                rating: 3,
                description: 'Review',
            });

        expect(response.status).toBe(201);
        expect(response.body.bookId).toBe('4');
        expect(response.body._id).toBeDefined();
    });
});

describe('GET /api/review', () => {
    beforeEach(async () => {
        await Review.create([
            { bookId: '1', rating: 5, description: 'Review 1', createdAt: new Date() },
            { bookId: '1', rating: 4, description: 'Review 2', createdAt: new Date(Date.now() + 1000) },
            { bookId: '2', rating: 3, description: 'Review 3' },
        ]);
    });

    it('Sorted reviews', async () => {
        const response = await request(app).get('/api/review?entity1Id=1');

        expect(response.status).toBe(200);
        expect(response.body.length).toBe(2);
        expect(response.body[0].rating).toBe(4);
        expect(response.body[1].rating).toBe(5);
    });
});

describe('POST /api/review/_counts', () => {
    beforeEach(async () => {
        await Review.create([
            { bookId: '1', rating: 5, description: 'Text 1' },
            { bookId: '1', rating: 4, description: 'Text 2' },
            { bookId: '2', rating: 3, description: 'Text 3' },
        ]);
    });

    it('Amount of reviews per id', async () => {
        const response = await request(app)
            .post('/api/review/_counts')
            .send({
                entity1Ids: ['1', '2', '3'],
            });

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            '1': 2,
            '2': 1,
            '3': 0,
        });
    });

    it('Status 400', async () => {
        const response = await request(app)
            .post('/api/review/_counts')
            .send({
                entity1Ids: 'not-array',
            });

        expect(response.status).toBe(400);
    });

    it('Empty array', async () => {
        const response = await request(app)
            .post('/api/review/_counts')
            .send({
                entity1Ids: [],
            });

        expect(response.status).toBe(200);
        expect(response.body).toEqual({});
    });
});


