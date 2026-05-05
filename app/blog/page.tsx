import React from 'react'
import Link from "next/link";
function blogPage() {
    const blogs = [
        {slug:"node",title:"node basic"},
        {slug:"react",title:"react basic"},
        {slug:"nextjs",title:"nextjs basic"},
    ]
  return (
    <>
    <div>blog page</div>
    <ul>
        {blogs.map((blog)=>(
            <li key={blog.slug}>
                <Link href={`/blog/${blog.slug}`}>
                {blog.title}
                </Link>
                </li>
        ))}
    </ul>
    </>
  )
}

export default blogPage