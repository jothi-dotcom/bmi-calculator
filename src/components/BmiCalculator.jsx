import React, { useState, useMemo } from "react";


export default function BMICalculator() {
  // units: "metric" (kg, cm) or "imperial" (lb, ft+in)
  const [units, setUnits] = useState("metric");

  // Metric inputs
  const [weightKg, setWeightKg] = useState(70);
  const [heightCm, setHeightCm] = useState(170);

  // Imperial inputs
  const [weightLbs, setWeightLbs] = useState(154);
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(7);

  const [age, setAge] = useState(25);
  const [gender, setGender] = useState("other");

  // Helper conversions
  const heightMeters = useMemo(() => {
    if (units === "metric") {
      return Math.max(0.01, Number(heightCm) / 100);
    }
    const totalInches = Number(heightFt) * 12 + Number(heightIn);
    return Math.max(0.01, totalInches * 0.0254);
  }, [units, heightCm, heightFt, heightIn]);

  const weightKgValue = useMemo(() => {
    return units === "metric"
      ? Number(weightKg)
      : Number(weightLbs) * 0.45359237;
  }, [units, weightKg, weightLbs]);

  const bmi = useMemo(() => {
    const w = Number(weightKgValue);
    const h = Number(heightMeters);
    if (!h || h <= 0) return 0;
    return w / (h * h);
  }, [weightKgValue, heightMeters]);

  const bmiRounded = useMemo(() => {
    return Number.isFinite(bmi) ? Math.round(bmi * 10) / 10 : 0;
  }, [bmi]);

  const bmiCategory = useMemo(() => {
    if (!bmi || bmi === 0) return "—";
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Normal (Healthy)";
    if (bmi < 30) return "Overweight";
    return "Obese";
  }, [bmi]);

  const idealWeightRange = useMemo(() => {
    // Ideal BMI range: 18.5 - 24.9
    const min = 18.5 * heightMeters * heightMeters;
    const max = 24.9 * heightMeters * heightMeters;
    // return in both kg and lbs
    return {
      minKg: Math.round(min * 10) / 10,
      maxKg: Math.round(max * 10) / 10,
      minLbs: Math.round(min / 0.45359237 * 10) / 10,
      maxLbs: Math.round(max / 0.45359237 * 10) / 10,
    };
  }, [heightMeters]);

  function resetAll() {
    setWeightKg(70);
    setHeightCm(170);
    setWeightLbs(154);
    setHeightFt(5);
    setHeightIn(7);
    setAge(25);
    setGender("other");
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white/80 dark:bg-slate-800/80 rounded-2xl shadow-md">
      <h1 className="text-2xl font-semibold mb-4">BMI Calculator</h1>

      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setUnits("metric")}
          className={`px-3 py-1 rounded-md border ${units === "metric" ? "bg-sky-600 text-white border-sky-600" : "bg-transparent"}`}>
          Metric (kg, cm)
        </button>
        <button
          onClick={() => setUnits("imperial")}
          className={`px-3 py-1 rounded-md border ${units === "imperial" ? "bg-sky-600 text-white border-sky-600" : "bg-transparent"}`}>
          Imperial (lb, ft/in)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Weight */}
        <div>
          <label className="block text-sm font-medium mb-1">Weight</label>
          {units === "metric" ? (
            <div className="flex gap-2 items-center">
              <input
                type="number"
                min="1"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full p-2 rounded-md border"
                aria-label="Weight in kilograms"
              />
              <span className="text-sm">kg</span>
            </div>
          ) : (
            <div className="flex gap-2 items-center">
              <input
                type="number"
                min="1"
                value={weightLbs}
                onChange={(e) => setWeightLbs(e.target.value)}
                className="w-full p-2 rounded-md border"
                aria-label="Weight in pounds"
              />
              <span className="text-sm">lb</span>
            </div>
          )}
        </div>

        {/* Height */}
        <div>
          <label className="block text-sm font-medium mb-1">Height</label>
          {units === "metric" ? (
            <div className="flex gap-2 items-center">
              <input
                type="number"
                min="30"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="w-full p-2 rounded-md border"
                aria-label="Height in centimeters"
              />
              <span className="text-sm">cm</span>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                type="number"
                min="1"
                value={heightFt}
                onChange={(e) => setHeightFt(e.target.value)}
                className="w-1/2 p-2 rounded-md border"
                aria-label="Height feet"
              />
              <input
                type="number"
                min="0"
                max="11"
                value={heightIn}
                onChange={(e) => setHeightIn(e.target.value)}
                className="w-1/2 p-2 rounded-md border"
                aria-label="Height inches"
              />
            </div>
          )}
        </div>

        {/* Age */}
        <div>
          <label className="block text-sm font-medium mb-1">Age (optional)</label>
          <input
            type="number"
            min="1"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full p-2 rounded-md border"
            aria-label="Age"
          />
        </div>

        {/* Gender */}
        <div>
          <label className="block text-sm font-medium mb-1">Gender (optional)</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full p-2 rounded-md border"
            aria-label="Gender select"
          >
            <option value="other">Prefer not to say</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
        </div>
      </div>

      <div className="mt-6 p-4 rounded-xl border bg-slate-50/60 dark:bg-slate-900/60">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <div className="text-sm text-slate-600">Your BMI</div>
            <div className="text-3xl font-bold">{bmiRounded || "—"}</div>
            <div className="text-sm mt-1">{bmiCategory}</div>
          </div>

          <div className="text-right">
            <div className="text-sm text-slate-600">Ideal range</div>
            {units === "metric" ? (
              <div className="font-medium">{idealWeightRange.minKg} - {idealWeightRange.maxKg} kg</div>
            ) : (
              <div className="font-medium">{idealWeightRange.minLbs} - {idealWeightRange.maxLbs} lb</div>
            )}
            <div className="text-xs text-slate-500 mt-1">(BMI 18.5 — 24.9)</div>
          </div>
        </div>

        <div className="mt-4">
          <div className="text-sm font-medium mb-1">Interpretation</div>
          <ul className="text-sm list-disc pl-5 text-slate-700">
            <li>Underweight: BMI &lt; 18.5</li>
            <li>Normal (Healthy): BMI 18.5–24.9</li>
            <li>Overweight: BMI 25–29.9</li>
            <li>Obese: BMI ≥ 30</li>
          </ul>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => {
              // copy result summary to clipboard
              const text = `BMI: ${bmiRounded} (${bmiCategory}) — Ideal: ${units === "metric" ? `${idealWeightRange.minKg}-${idealWeightRange.maxKg} kg` : `${idealWeightRange.minLbs}-${idealWeightRange.maxLbs} lb`}`;
              navigator.clipboard?.writeText(text);
            }}
            className="px-3 py-2 rounded-md border hover:bg-slate-100"
          >
            Copy Result
          </button>

          <button
            onClick={resetAll}
            className="px-3 py-2 rounded-md border hover:bg-slate-100"
          >
            Reset
          </button>
        </div>
      </div>

      <footer className="mt-4 text-xs text-slate-500">Note: BMI is a simple screening tool. It does not measure body fat directly. For medical advice, consult a healthcare professional.</footer>
    </div>
  );
}
