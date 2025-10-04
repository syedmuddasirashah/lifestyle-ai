
import { useState } from 'react'
export default function MealPlanner() {
  const [calories, setCalories] = useState(2000)
  const [diet, setDiet] = useState('balanced')
  const [days, setDays] = useState(3)
  const [plan, setPlan] = useState([])

  function generatePlan() {
    const perMeal = Math.max(200, Math.floor(calories / 3))
    const meals = {
      balanced: {
        breakfast: ['Oatmeal with banana', 'Greek yogurt with berries', 'Egg white omelette with spinach'],
        lunch: ['Grilled chicken salad', 'Quinoa bowl with veggies', 'Turkey sandwich on whole grain'],
        dinner: ['Baked salmon with veggies', 'Stir fry tofu and rice', 'Lean beef with sweet potato']
      },
      vegan: {
        breakfast: ['Chia pudding with fruit', 'Tofu scramble', 'Smoothie bowl with oats'],
        lunch: ['Lentil salad', 'Chickpea curry with rice', 'Veggie wrap with hummus'],
        dinner: ['Vegan chili', 'Grilled portobello & quinoa', 'Tofu stir fry']
      },
      keto: {
        breakfast: ['Avocado & eggs', 'Cheese omelette', 'Greek yogurt & nuts'],
        lunch: ['Chicken Caesar salad', 'Tuna salad', 'Grilled steak & greens'],
        dinner: ['Salmon & asparagus', 'Pork chops & cauliflower mash', 'Zucchini noodles with pesto']
      }
    }

    const chosen = meals[diet] || meals.balanced
    const newPlan = []
    for (let i=1;i<=days;i++) {
      newPlan.push({
        day:i,
        breakfast: chosen.breakfast[(i-1) % chosen.breakfast.length] + ` — approx ${perMeal} kcal`,
        lunch: chosen.lunch[(i-1) % chosen.lunch.length] + ` — approx ${perMeal} kcal`,
        dinner: chosen.dinner[(i-1) % chosen.dinner.length] + ` — approx ${perMeal} kcal`,
      })
    }
    setPlan(newPlan)
    window.scrollTo({top:document.body.scrollHeight, behavior:'smooth'})
  }

  return (
    <div className="container">
      <div className="card">
        <h1>🥗 Meal Planner (Starter)</h1>
        <p>Enter daily calories, choose a diet, and generate a simple meal plan.</p>

        <label>Daily Calories</label>
        <input type="number" value={calories} onChange={e=>setCalories(Number(e.target.value)||0)} />

        <label>Diet Preference</label>
        <select value={diet} onChange={e=>setDiet(e.target.value)}>
          <option value="balanced">Balanced</option>
          <option value="vegan">Vegan</option>
          <option value="keto">Keto</option>
        </select>

        <label>Days</label>
        <input type="number" value={days} min={1} max={14} onChange={e=>setDays(Number(e.target.value)||1)} />

        <button onClick={generatePlan}>Generate Meal Plan</button>

        <div className="results">
          {plan.length > 0 && (
            <>
              <h3>Your Meal Plan</h3>
              {plan.map(d=>(
                <div className="meal-day" key={d.day}>
                  <strong>Day {d.day}</strong>
                  <p>🍳 Breakfast: {d.breakfast}</p>
                  <p>🥗 Lunch: {d.lunch}</p>
                  <p>🍲 Dinner: {d.dinner}</p>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
