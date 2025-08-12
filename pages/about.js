import Head from 'next/head'
import { useState, useEffect } from 'react';
export default function About() {
    const [count, setCount] = useState(0);

    const showPopup = () => {
        alert('please explore more about from documentation')
    }

    useEffect(() => {
        setCount(1)
    }, [0])

    return (
        <>
            <Head>
                <title>About | LearnNext</title>
                <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
            </Head>
            <div className=" bg-orange-400  text-center p-6">
                <h2 className="text-3xl font-semibold">About Us</h2>
                <p onClick={showPopup} className="mt-4 bg-gray-300 p-3 m-3 rounded-lg shadow-lg hover:bg-gray-600">We are learning Next.js from scratch with Tailwind CSS &&
                    {`Count is ${count}`}
                </p>
            </div>
        </>

    );
}