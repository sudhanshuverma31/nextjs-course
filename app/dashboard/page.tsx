"use client";
import { useRouter } from "next/navigation";
import React from 'react'

function DashboardPage() {
      const router = useRouter();
    function handleClick() {
   
        router.push("/");
    }
  return (
    <>
    <div>Dashboard</div>
    <button style={{padding:"10px", backgroundColor: "lightblue"}} onClick={handleClick}>go to home</button>
    </>
  )
}

export default DashboardPage