import Head from 'next/head';
import Link from 'next/link';

export async function getStaticProps() {
    const posts = [{
        id: 'hello-next', title: 'Getting started with Next.js'
    },
    {
        id: 'hello-next1', title: " My name is nawal kumar i want to Learn about next js advance routing"
    }, {
        id: 'hello-next2', title: "myself Nawal Kumar and i am done with this. want to proced with deployment"
    }
    ]
    return { props: { posts }, revalidate: 60 };
}
export default function Blog({ posts }) {
    return (
        <>
            <Head><title>Blog | LearnNext</title>
                <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
            </Head>
            <div className="p-6">
                <h2 className="text-3xl font-semibold mb-4">Blog Posts</h2>
                <div className="flex flex-col h-auto gap-3 p-3  bg-orange-400 rounded-lg shadow-lg text-black">
                    {posts.map(post => (
                        <div className="flex items-center">
                            <h3 key={post.id} className="text-xl font-semibold">{post.title}</h3>
                            <Link key={post.id} href={`/blog/${post.id}`} className="text-lg hover:bg-orange-500 rounded-lg shadow-lg p-3 m-3">{post.id}</Link>
                        </div>
                    ))}
                </div>

            </div>
        </>
    )
}