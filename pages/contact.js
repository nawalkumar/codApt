import { useState, useEffect } from 'react';
import Head from 'next/head';
export default function Contact() {
    const [time, setTime] = useState('');
    useEffect(() => {
        fetch('/api/time')
            .then(res => res.json())
            .then(data => setTime(data.time));
    }, [])
    return (
        <>
            <Head>
                <title>Contact | LearnNext</title>
                <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
            </Head>
            <div className="p-6  bg-orange-400 text-center">
                <h2 className="text-3xl font-semibold">Contact Page</h2>
                <p className="mt-2 bg-gray-300 rounded-lg shadow-lg p-3 m-3  hover:bg-orange-500 ">Current server time from API: {time}</p>
            </div>
        </>
    )
}