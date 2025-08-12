import clientPromise from '../../lib/mongodb';
import bcrypt from 'bcryptjs';

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).json({ message: 'Method Not Allowed' });

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const client = await clientPromise;
    const db = client.db('learnnext');
    const users = db.collection('users');
    const existing = await users.findOne({ email });
    if (existing) {
        return res.status(409).json({ message: 'User already exists' });
    }
    const hashedPassword = bcrypt.hashSync(password, 10);

    const result = await users.insertOne({ name, email, password: hashedPassword, createdAt: new Date() });
    res.status(201).json({ message: 'User registered successfully', userId: result.insertedId });
}
