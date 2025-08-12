import Head from 'next/head';
import Link from 'next/link';
import React from 'react'

export default function Home() {
    return (
        <>
            <Head>
                <title>Home | LearnNext</title>
                <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
            </Head>
            <div className=" bg-orange-400 p-6 text-center">
                <h1 className="text-4xl font-bold mb-4">Welcome to LearnNext</h1>

                <nav className="space-x-4">

                    <button className="bg-black text-white p-2 m-2 text-lg shadow-lg rounded-lg"><Link href="/signup" className="text-white hover:underline">signup</Link></button>


                    <button className="bg-black text-white p-2 m-2 text-lg shadow-lg rounded-lg"> <Link href="/login" className="text-white hover:underline">login</Link></button>

                    <button className="bg-black text-white p-2 m-2 text-lg shadow-lg rounded-lg"> <Link href="/dashboard" className="hover:underline">Home</Link></button>
                </nav>
            </div>

            <div className=" mt-12 text-lg text-center text-gray-600">LearnNext is a simple, powerful, and flexible framework for building modern web applications with Next.js.</div>
        </>
    );
}
