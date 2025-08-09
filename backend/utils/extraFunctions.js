const convertOperators = (obj) => {
  const newObj = {};

  for (const key in obj) {
    const val = obj[key];

    // Check if the value is a string starting with {$...}
    if (typeof val === "string" && val.startsWith("{$") && val.endsWith("}")) {
      try {
        // Remove curly braces and split by colon
        const inner = val.slice(1, -1); // remove `{` and `}`
        const [operator, number] = inner.split(":");

        // operator: '$gte' | number: '148'
        newObj[key] = {
          [operator]: isNaN(Number(number)) ? number.trim() : Number(number),
        };
      } catch (err) {
        newObj[key] = val; // fallback
      }
    } else {
      newObj[key] = val;
    }
  }

  return newObj;
};
module.exports= convertOperators;