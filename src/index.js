// Fictional example for a Ketryx onboarding exercise. Not for clinical use.
const { z } = require('zod');
const { format } = require('date-fns');

const Input = z.object({
  carbsGrams: z.number().min(0).max(300),
  carbRatio: z.number().positive(),        // grams of carbs covered by 1 unit
  currentGlucose: z.number().min(20).max(600),
  targetGlucose: z.number().min(70).max(180),
  correctionFactor: z.number().positive(), // mg/dL lowered by 1 unit
});

function calculateDose(raw) {
  const i = Input.parse(raw);
  const meal = i.carbsGrams / i.carbRatio;
  const correction = Math.max(0, (i.currentGlucose - i.targetGlucose) / i.correctionFactor);
  return Math.round((meal + correction) * 2) / 2; // round to 0.5 units
}

module.exports = { calculateDose };

if (require.main === module) {
  const dose = calculateDose({ carbsGrams: 60, carbRatio: 10, currentGlucose: 180, targetGlucose: 110, correctionFactor: 35 });
  console.log(`${format(new Date(), 'yyyy-MM-dd HH:mm')} suggested dose: ${dose} U`);
}
