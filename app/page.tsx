use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";
import {
  Apple,
  Beef,
  Bread,
  Coffee,
  Plus,
  Flame,
  Utensils,
  Activity,
  Target,
  Zap,
  TrendingUp,
  Clock,
  CheckCircle2,
  X,
} from "lucide-react";

type MealType = "breakfast" | "lunch" | "dinner" | "snack";
type Meal = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  type: MealType;
};

const mealIcons: Record<MealType, React.ReactNode> = {
  breakfast: <Coffee className="h-4 w-4" />,
  lunch: <Bread className="h-4 w-4" />,
  dinner: <Beef className="h-4 w-4" />,
  snack: <Apple className="h-4 w-4" />,
};

const mealLabels: Record<MealType, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snack: "Snack",
};

const defaultMeals: Meal[] = [
  {
    id: "1",
    name: "Oatmeal with Berries",
    calories: 350,
    protein: 12,
    carbs: 58,
    fat: 7,
    type: "breakfast",
  },
  {
    id: "2",
    name: "Grilled Chicken Salad",
    calories: 420,
    protein: 35,
    carbs: 12,
    fat: 24,
    type: "lunch",
  },
  {
    id: "3",
    name: "Salmon with Rice",
    calories: 520,
    protein: 42,
    carbs: 45,
    fat: 16,
    type: "dinner",
  },
  {
    id: "4",
    name: "Greek Yogurt & Almonds",
    calories: 180,
    protein: 15,
    carbs: 8,
    fat: 10,
    type: "snack",
  },
];

export default function Home() {
  const [meals, setMeals] = useState<Meal[]>(defaultMeals);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    calories: "",
    protein: "",
    carbs: "",
    fat: "",
    type: "snack" as MealType,
  });

  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = meals.reduce((sum, m) => sum + m.carbs, 0);
  const totalFat = meals.reduce((sum, m) => sum + m.fat, 0);

  const goalCalories = 2000;
  const goalProtein = 150;
  const goalCarbs = 250;
  const goalFat = 65;

  const progress = Math.min((totalCalories / goalCalories) * 100, 100);

  const addMeal = () => {
    const meal: Meal = {
      id: Date.now().toString(),
      name: formData.name,
      calories: Number(formData.calories),
      protein: Number(formData.protein),
      carbs: Number(formData.carbs),
      fat: Number(formData.fat),
      type: formData.type,
    };
    setMeals([...meals, meal]);
    setFormData({ name: "", calories: "", protein: "", carbs: "", fat: "", type: "snack" });
    setShowForm(false);
  };

  const removeMeal = (id: string) => {
    setMeals(meals.filter((m) => m.id !== id));
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15">
              <Flame className="h-4.5 w-4.5 text-primary" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              <span className="gradient-text">CalTrack</span>
            </span>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex">
            <a className="text-foreground font-medium" href="#">Dashboard</a>
            <a className="transition hover:text-foreground" href="#">Meals</a>
            <a className="transition hover:text-foreground" href="#">Progress</a>
            <a className="transition hover:text-foreground" href="#">Settings</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="h-8 px-3">
              Sign in
            </Button>
            <ShimmerButton className="h-8 px-4 text-xs">Get Started</ShimmerButton>
          </div>
        </div>
      </header>

      <main className="container py-8">
        {/* Daily Summary Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="relative overflow-hidden border-primary/10 p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Calories
                </p>
                <p className="mt-1.5 text-2xl font-bold">{totalCalories}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  goal: {goalCalories}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Flame className="h-5 w-5 text-primary" />
              </div>
            </div>
            {/* Progress bar */}
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              {progress.toFixed(0)}% of daily goal
            </p>
          </Card>

          <Card className="border-primary/10 p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Protein
                </p>
                <p className="mt-1.5 text-2xl font-bold">{totalProtein}g</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  goal: {goalProtein}g
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Beef className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
                style={{ width: `${Math.min((totalProtein / goalProtein) * 100, 100)}%` }}
              />
            </div>
          </Card>

          <Card className="border-primary/10 p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Carbs
                </p>
                <p className="mt-1.5 text-2xl font-bold">{totalCarbs}g</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  goal: {goalCarbs}g
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Bread className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-400 transition-all duration-500"
                style={{ width: `${Math.min((totalCarbs / goalCarbs) * 100, 100)}%` }}
              />
            </div>
          </Card>

          <Card className="border-primary/10 p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Fat
                </p>
                <p className="mt-1.5 text-2xl font-bold">{totalFat}g</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  goal: {goalFat}g
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Activity className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-pink-500 to-rose-400 transition-all duration-500"
                style={{ width: `${Math.min((totalFat / goalFat) * 100, 100)}%` }}
              />
            </div>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Meal Log */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Today&apos;s Meals</h2>
              <Button
                size="sm"
                className="h-8 gap-1.5 text-xs"
                onClick={() => setShowForm(true)}
              >
                <Plus className="h-3.5 w-3.5" />
                Add Meal
              </Button>
            </div>

            {/* Add Meal Form */}
            {showForm && (
              <Card className="border-primary/20 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-semibold">New Meal Entry</h3>
                  <button
                    onClick={() => setShowForm(false)}
                    className="text-muted-foreground hover:text-foreground transition"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      Meal Name
                    </label>
                    <input
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition"
                      placeholder="e.g. Grilled Chicken Salad"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      Meal Type
                    </label>
                    <select
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition"
                      value={formData.type}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          type: e.target.value as MealType,
                        })
                      }
                    >
                      <option value="breakfast">Breakfast</option>
                      <option value="lunch">Lunch</option>
                      <option value="dinner">Dinner</option>
                      <option value="snack">Snack</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      Calories
                    </label>
                    <input
                      type="number"
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition"
                      placeholder="350"
                      value={formData.calories}
                      onChange={(e) =>
                        setFormData({ ...formData, calories: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      Protein (g)
                    </label>
                    <input
                      type="number"
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition"
                      placeholder="30"
                      value={formData.protein}
                      onChange={(e) =>
                        setFormData({ ...formData, protein: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      Carbs (g)
                    </label>
                    <input
                      type="number"
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition"
                      placeholder="45"
                      value={formData.carbs}
                      onChange={(e) =>
                        setFormData({ ...formData, carbs: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      Fat (g)
                    </label>
                    <input
                      type="number"
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition"
                      placeholder="15"
                      value={formData.fat}
                      onChange={(e) =>
                        setFormData({ ...formData, fat: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="mt-4 flex justify-end gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </Button>
                  <ShimmerButton
                    className="h-9 px-5 text-xs"
                    onClick={addMeal}
                    disabled={
                      !formData.name ||
                      !formData.calories ||
                      !formData.protein ||
                      !formData.carbs ||
                      !formData.fat
                    }
                  >
                    Add to Log
                  </ShimmerButton>
                </div>
              </Card>
            )}

            {/* Meal List */}
            <div className="space-y-2">
              {(
                ["breakfast", "lunch", "dinner", "snack"] as MealType[]
              ).map((type) => {
                const typeMeals = meals.filter((m) => m.type === type);
                if (typeMeals.length === 0) return null;
                return (
                  <div key={type}>
                    <div className="mb-2 flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      {mealIcons[type]}
                      {mealLabels[type]}
                    </div>
                    {typeMeals.map((meal) => (
                      <Card
                        key={meal.id}
                        className="mb-2 flex items-center justify-between p-4 transition hover:border-border/80 group"
                      >
                        <div className="flex-1">
                          <p className="text-sm font-medium">{meal.name}</p>
                          <div className="mt-1 flex gap-3 text-xs text-muted-foreground">
                            <span>P: {meal.protein}g</span>
                            <span>C: {meal.carbs}g</span>
                            <span>F: {meal.fat}g</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold tabular-nums">
                            {meal.calories}
                          </span>
                          <button
                            onClick={() => removeMeal(meal.id)}
                            className="text-muted-foreground/50 hover:text-red-400 transition opacity-0 group-hover:opacity-100"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </Card>
                    ))}
                  </div>
                );
              })}
              {meals.length === 0 && (
                <Card className="flex flex-col items-center justify-center py-12 border-dashed">
                  <Utensils className="mb-3 h-8 w-8 text-muted-foreground/50" />
                  <p className="text-sm text-muted-foreground">
                    No meals logged yet today
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="mt-3"
                    onClick={() => setShowForm(true)}
                  >
                    <Plus className="mr-1.5 h-3.5 w-3.5" />
                    Add your first meal
                  </Button>
                </Card>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Macro Breakdown */}
            <Card className="p-5">
              <h3 className="mb-4 text-sm font-semibold">Macro Breakdown</h3>
              <div className="space-y-3">
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Protein</span>
                    <span className="font-medium">{totalProtein}g</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all duration-500"
                      style={{
                        width: `${Math.min(
                          (totalProtein / (totalProtein + totalCarbs + totalFat)) *
                            100,
                          100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Carbs</span>
                    <span className="font-medium">{totalCarbs}g</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-amber-500 transition-all duration-500"
                      style={{
                        width: `${Math.min(
                          (totalCarbs / (totalProtein + totalCarbs + totalFat)) *
                            100,
                          100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Fat</span>
                    <span className="font-medium">{totalFat}g</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-pink-500 transition-all duration-500"
                      style={{
                        width: `${Math.min(
                          (totalFat / (totalProtein + totalCarbs + totalFat)) *
                            100,
                          100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="p-5">
              <h3 className="mb-4 text-sm font-semibold">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                    <Target className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Days Streak</p>
                    <p className="text-sm font-semibold">12 days</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/10">
                    <CheckCircle2 className="h-4 w-4 text-green-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Goal On Track
                    </p>
                    <p className="text-sm font-semibold">
                      {totalCalories <= goalCalories ? "Yes" : "Over by " + (totalCalories - goalCalories)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10">
                    <Zap className="h-4 w-4 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Remaining
                    </p>
                    <p className="text-sm font-semibold">
                      {Math.max(goalCalories - totalCalories, 0)} cal
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Tip Card */}
            <Card className="border-primary/20 bg-gradient-to-br from-primary/[0.03] to-accent/[0.03] p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <TrendingUp className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Pro Tip</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Try to distribute your protein intake evenly across all meals
                    for better muscle protein synthesis.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
