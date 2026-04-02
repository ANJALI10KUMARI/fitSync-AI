const User = require("../models/User");

const calculatePlan = (weight, height, goal) => {
  const bmi = weight / (height / 100) ** 2;

  let category = "";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal";
  else category = "Overweight";

  let calories = weight * 30;
  if (goal === "loss") calories -= 500;
  if (goal === "gain") calories += 500;

  let protein = weight * (goal === "gain" ? 1.8 : 1.2);

  let plan = {};

  if (goal === "loss") {
    plan = {
      workout: "Cardio 30 min + HIIT 15 min daily",
      weeklyWorkout: [
        "Mon: Cardio + Abs",
        "Tue: HIIT + Legs",
        "Wed: Cardio + Core",
        "Thu: HIIT + Full Body",
        "Fri: Cardio",
        "Sat: Yoga",
        "Sun: Rest",
      ],
      diet: {
        breakfast: "Oats + 2 eggs + green tea",
        lunch: "2 roti + dal + sabzi",
        dinner: "Grilled paneer/soyabean + salad",
        snacks: "Fruits + almonds",
      },
      tip: "Maintain calorie deficit and stay hydrated 💧",
    };
  } else if (goal === "gain") {
    plan = {
      workout: "Strength training 60 min daily",
      weeklyWorkout: [
        "Mon: Chest",
        "Tue: Back",
        "Wed: Legs",
        "Thu: Shoulders",
        "Fri: Arms",
        "Sat: Full Body",
        "Sun: Rest",
      ],
      diet: {
        breakfast: "Milk + banana + peanut butter",
        lunch: "Rice + chicken/paneer + dal",
        dinner: "Chapati + soyabean + sabzi",
        snacks: "Dry fruits + protein shake",
      },
      tip: "Calorie surplus + proper sleep 😴",
    };
  } else {
    plan = {
      workout: "Light cardio + yoga",
      weeklyWorkout: [
        "Mon: Yoga",
        "Tue: Walk",
        "Wed: Cardio",
        "Thu: Yoga",
        "Fri: Walk",
        "Sat: Light workout",
        "Sun: Rest",
      ],
      diet: {
        breakfast: "Fruits + milk",
        lunch: "Balanced diet",
        dinner: "Light food + salad",
        snacks: "Nuts + fruits",
      },
      tip: "Consistency is key 🔁",
    };
  }

  return {
    bmi,
    category,
    calories: Math.round(calories),
    protein: Math.round(protein),
    plan,
  };
};

// ✅ CREATE PLAN API
exports.createPlan = async (req, res) => {
  try {
    const { name, weight, height, goal } = req.body;

    if (!name || !weight || !height) {
      return res.status(400).json("Please fill all fields");
    }

    const result = calculatePlan(weight, height, goal);

    const user = new User({
      name,
      weight,
      height,
      goal,
      bmi: result.bmi,
      plan: result.plan,
    });

    await user.save();

    res.json(result);
  } catch (error) {
    res.status(500).json("Server Error");
  }
};
