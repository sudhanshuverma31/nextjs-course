interface BlogPageProps{
    params:{
        slug:string;
    }
}
const blogData: Record<string,{title:string,content:string}>={
    "node":{
        title:"node basic"
        ,content:"this is node content"
    },
    "react":{
        title:"react basic",
        content:"this is react content"
    }
}
 
export default async function BlogDetailPage({params}:BlogPageProps) {
  const {slug} = await params;
  const blog = blogData[slug];
  if(!blog){
    return <h1>blog not found</h1>
  }
    return (
        <div>
            <h1>{blog.title}</h1>
            <p>{blog.content}</p>
            <p>
                slug url:{slug}
            </p>
        </div>
    )
}