import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import jwt from 'jsonwebtoken';

export default function Dashboard() {
    const [user, setUser] = useState(null);
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem('token');
        console.log('token is ', token);
        if (!token) {
            router.push('/login');
            console.log('No token found, redirecting to login...');
            return;
        }

        try {
            const decoded = jwt.decode(token);
            console.log('Decoded token:', decoded);
            setUser(decoded);
        } catch (err) {
            router.push('/login');
        }
    }, []);
    console.log('Dashboard user:', user);

    if (!user) return <p>Loading...</p>;

    return (
        <>
            <Head>
                <title>Home | LearnNext</title>
                <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
            </Head>
            <div className=" bg-orange-400 p-6 text-center">
                <h1 className="text-3xl">Welcome, {user.email}</h1>
                <h1 className="text-4xl font-bold mb-4">Welcome to LearnNext</h1>

                <nav className="space-x-4">

                    <button className="bg-black text-white p-2 m-2 text-lg shadow-lg rounded-lg"><Link href="/about" className="text-white hover:underline">About</Link></button>


                    <button className="bg-black text-white p-2 m-2 text-lg shadow-lg rounded-lg"> <Link href="/blog" className="text-white hover:underline">Blog</Link></button>

                    <button className="bg-black text-white p-2 m-2 text-lg shadow-lg rounded-lg"> <Link href="/contact" className="hover:underline">Contact</Link></button>
                    <button onClick={() => {
                        localStorage.removeItem('token');
                        router.push('/login');
                    }} className="bg-black text-white p-2 m-2 text-lg shadow-lg rounded-lg">Logout</button>
                </nav>
            </div>

            <div className=" mt-12 text-lg text-center text-gray-600">LearnNext is a simple, powerful, and flexible framework for building modern web applications with Next.js.</div>
        </>
    );
}
