import React from 'react'

import Link from "next/link";

interface ProductsPageProps{
    searchParams:{
        category?:string;
        sort?:string;
    }
}

const products = [
    {id:1,name:"product 1",category:"electronics"},
    {id:2,name:"product 2",category:"clothing"},
    {id:3,name:"product 3",category:"electronics"},
    {id:4,name:"product 4",category:"clothing"},
]

export default function ProductPage({searchParams}:ProductsPageProps) {
    const {category,sort} = searchParams;
    let filteredProducts = products;
    if(category){
        filteredProducts = filteredProducts.filter(product=>product.category === category);
    }


    if(sort === "asc"){
        filteredProducts = filteredProducts.sort((a,b)=>a.name.localeCompare(b.name));
    }else if(sort === "desc"){
        filteredProducts = filteredProducts.sort((a,b)=>b.name.localeCompare(a.name));
    }
    return (
        <div>
            <h1>Product Page</h1>
            <div style={{ display:"flex", gap:"20px" }}>
                <Link href="/products?category=electronics">Electronics</Link>
                <Link href="/products?category=clothing">Clothing</Link>
                <Link href="/products?sort=asc">Sort Ascending</Link>
                <Link href="/products?sort=desc">Sort Descending</Link>
            </div>
            <p>
                current filter:<b>{category || "All Categories"}</b> | <b>{sort === "asc" ? "Ascending" : sort === "desc" ? "Descending" : "None"}</b>
            </p>
            <ul> 
                {filteredProducts.map(product => (
                    <li key={product.id}>{product.name}</li>
                ))}
            </ul>
        </div>
    );
}
