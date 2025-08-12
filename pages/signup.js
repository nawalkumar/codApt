import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function Signup() {
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [msg, setMsg] = useState('');
    const router = useRouter();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch('/api/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form)
        });

        const data = await res.json();
        if (res.ok) {
            setMsg('Signup successful!');
            router.push('/login'); // Optional redirect
        } else {
            setMsg(data.message || 'Signup failed');
        }
    };

    return (
        <>
            <Head>
                <title>Signup | LearnNext</title>
                <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
            </Head>
            <div className="p-6  bg-orange-200 max-w-md mx-auto">
                <h2 className="text-2xl font-bold mb-4">Sign Up</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input name="name" onChange={handleChange} className="w-full border p-2" placeholder="Name" required />
                    <input name="email" type="email" onChange={handleChange} className="w-full border p-2" placeholder="Email" required />
                    <input name="password" type="password" onChange={handleChange} className="w-full border p-2" placeholder="Password" required />
                    <button type="submit" className="bg-orange-600 text-white px-4 py-2 rounded">Sign Up</button>
                    <p className="text-sm text-red-500">{msg}</p>
                </form>
            </div>
        </>
    );
}
