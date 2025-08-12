// pages/api/users.js
import clientPromise from '../../lib/mongodb';

export default async function handler(req, res) {
    const client = await clientPromise;
    const db = client.db('learnnext'); // Use your actual DB name

    const collection = db.collection('users');

    if (req.method === 'GET') {
        try {
            const users = await collection.find({}).toArray();
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ message: 'Failed to fetch users', error });
        }
    }

    else if (req.method === 'POST') {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({ message: 'Name and email are required' });
        }

        try {
            const result = await collection.insertOne({ name, email, createdAt: new Date() });
            res.status(201).json({ message: 'User added', userId: result.insertedId });
        } catch (error) {
            res.status(500).json({ message: 'Failed to add user', error });
        }
    }

    else {
        res.setHeader('Allow', ['GET', 'POST']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}
