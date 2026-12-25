# Supplement price calculator

Calculate the cost per serving for one pack. Add the amount of an ingredient per serving to get the cost per 100 mg and per gram. The calculator opens blank and has no catalogue, rankings or sponsored offers.

**Use offline.** Download this repository, extract it and open [index.html](index.html) in a modern browser. Keep [calculator.js](calculator.js) alongside it. No installation or account is needed.

## Reading a label

1. Enter the amount paid for one pack in pounds sterling.
2. Enter the number of full servings. For 60 capsules at two capsules per serving, enter 30.
3. Optionally enter the mass of one ingredient per full serving. Choose micrograms, milligrams or grams. For minerals use the declared elemental quantity. Do not enter an IU value.

The cost per serving is the pack cost divided by the servings. We convert ingredient mass to a common unit, calculate from unrounded values and round only the displayed result. For blends we attribute the whole pack cost to the selected ingredient. This is a measure of cost, with no inference about quality or dosage.

## Privacy and checks

All calculations run in the browser. No form submission, online price lookup, storage or tracking is involved. **Clear all** resets the fields and results. The source contains invented arithmetic tests only. Run `node test.js` with Node.js 18 or later to check conversions, invalid data and rounding.

Published by [Protokols](https://www.protokols.co.uk/), a UK supplement company. Please report calculator issues using fictional inputs only.
