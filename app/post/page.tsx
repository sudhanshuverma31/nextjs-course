import React from 'react';

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

async function PostPage() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/postss', {
      next: { revalidate: 3600 } // Cache for 1 hour
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch posts: ${res.status}`);
    }

    const data: Post[] = await res.json();
    console.log(data);

    return (
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-6">Posts</h1>
        <ul className="space-y-4">
          {data.map((item: Post) => (
            <li key={item.id} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
              <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
              <p className="text-gray-700">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  } catch (error) {
    throw error; // Let error.tsx handle it
  }
}

export default PostPage;