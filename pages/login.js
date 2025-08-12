import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [msg, setMsg] = useState('');
    const router = useRouter();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form)
        });

        const data = await res.json();

        if (res.ok) {
            localStorage.setItem('token', data.token);
            router.push('/dashboard');
            console.log('Redirecting to dashboard...');
        } else {
            setMsg(data.message);
        }
    };

    return (
        <>
            <Head>
                <title>Login | LearnNext</title>
                <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
            </Head>
            <div className="p-6  bg-orange-200 max-w-md mx-auto">
                <h2 className="text-2xl font-bold mb-4">Login</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input name="email" type="email" onChange={handleChange} className="w-full border p-2" placeholder="Email" required />
                    <input name="password" type="password" onChange={handleChange} className="w-full border p-2" placeholder="Password" required />
                    <button type="submit" className="bg-orange-600 text-white px-4 py-2 rounded">Login</button>
                    <p className="text-sm text-red-500">{msg}</p>
                </form>
            </div>
        </>
    );
}