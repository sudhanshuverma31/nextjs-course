import React from 'react'
import type {ReactNode} from "react"

export default function DashboardLayout({children}: {children: ReactNode}) {
    return (
        <div>
            <header>Dashboard Header</header>
            <main>
            <div style={{display:"flex", gap:"20px", marginBottom:"20px"}}>
                    <a href="/">Dashboard Home</a>
                    <a href="/users">Users</a>
                    <a href="/dashboard/analytics">Analytics</a>
                </div>
                
                {children}
                
            </main>
        </div>
    )
}