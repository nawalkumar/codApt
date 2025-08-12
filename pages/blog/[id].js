import Head from 'next/head';
import { useRouter } from 'next/router';

export async function getStaticPaths() {
    return {
        paths: [
            { params: { id: 'hello-next' } },
            { params: { id: 'hello-next1' } },
            { params: { id: 'hello-next2' } },
        ],
        fallback: false,
    };
}

export async function getStaticProps({ params }) {
    const posts = {
        'hello-next': {
            title: 'Getting Started with Next.js',
            content: 'This is the content for hello-next.',
        },
        'hello-next1': {
            title: 'Advanced Routing in Next.js',
            content: 'This is the content for hello-next1.',
        },
        'hello-next2': {
            title: 'Deploying Next.js Apps',
            content: 'This is the content for hello-next2.',
        },
    };

    const post = posts[params.id] || { title: 'Post Not Found', content: 'No content available.' };

    return {
        props: { post },
    };
}

export default function Post({ post }) {
    return (
        <>
            <Head>
                <title>{post.title} | LearnNext</title>
                <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
            </Head>
            <div className="p-6 bg-orange-400">
                <h2 className="text-3xl font-semibold mb-2">{post.title}</h2>
                <p className="text-lg  bg-gray-300  rounded-lg shadow-lg p-3 m-3 ">{post.content}</p>
            </div>
        </>
    );
}
