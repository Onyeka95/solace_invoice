const ones = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
  "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const scales: [number, string][] = [[1e12, "trillion"], [1e9, "billion"], [1e6, "million"], [1e3, "thousand"], [100, "hundred"]];

function words(n: number): string {
  if (n < 20) return ones[n];
  if (n < 100) return [tens[Math.floor(n / 10)], ones[n % 10]].filter(Boolean).join("-");
  const [size, name] = scales.find(([s]) => n >= s)!;
  const rest = n % size;
  const join = rest === 0 ? "" : rest < 100 ? " and " : " ";
  return `${words(Math.floor(n / size))} ${name}${join}${rest ? words(rest) : ""}`;
}

export function nairaInWords(amount: number) {
  const totalKobo = Math.round(amount * 100);
  const kobo = totalKobo % 100;
  const text = `${words(Math.floor(totalKobo / 100)) || "zero"} naira${kobo ? `, ${words(kobo)} kobo` : ""} only`;
  return text.charAt(0).toUpperCase() + text.slice(1);
}
