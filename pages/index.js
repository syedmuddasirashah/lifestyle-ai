
import Link from 'next/link'

export default function Home() {
  return (
    <div className="container">
      <div className="card">
        <h1>AI Lifestyle Hub — Starter</h1>
        <p>Create meal plans, workouts, and travel budgets. This starter includes a Meal Planner tool.</p>
        <ul>
          <li><Link href="/meal-planner">Meal Planner</Link></li>
        </ul>
        <hr />
        <p style={{fontSize:14}}>Follow the README to deploy to Vercel. This project is intentionally minimal and secure (no external APIs, no data stored).</p>
      </div>
    </div>
  )
}
