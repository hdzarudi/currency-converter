import { useState } from "react";

export default function Converter() {
  const [amount, setAmount] = useState("");
  const [dollarPrice, setDollarPrice] = useState("");
  const [isDollarToRial, setIsDollarToRial] = useState(true);

  const amountNumber = Number(amount);
  const dollarPriceNumber = Number(dollarPrice);

  let result = 0;

  if (amount !== "" && dollarPriceNumber > 0) {
    if (isDollarToRial) {
      result = amountNumber * dollarPriceNumber;
    } else {
      result = (amountNumber / dollarPriceNumber).toFixed(2);
    }
  }

  const handleAmountChange = (e) => {
    setAmount(e.target.value);
  };

  const handleDollarPriceChange = (e) => {
    setDollarPrice(e.target.value);
  };
return (
    <div
      dir="rtl"
      className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-100 via-white to-sky-100"
    >
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl ring-1 ring-gray-100 p-8 space-y-5">
        <h2 className="text-2xl font-extrabold text-center text-gray-800">
          مبدل ارز ریال و دلار
        </h2>

        <input
          type="number"
          value={dollarPrice}
          onChange={handleDollarPriceChange}
          placeholder="نرخ هر دلار وارد کنید"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 placeholder:text-gray-400 outline-hidden transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
        />

        <input
          type="number"
          value={amount}
          onChange={handleAmountChange}
          placeholder="مبلغ را وارد کنید"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 placeholder:text-gray-400 outline-hidden transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
        />

        <button
          onClick={() => setIsDollarToRial(!isDollarToRial)}
          className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 hover:shadow-lg active:scale-95 cursor-pointer"
        >
          تعویض جهت ({isDollarToRial ? "دلار به ریال" : "ریال به دلار"})
        </button>

        <h2 className="rounded-xl bg-indigo-50 py-5 text-center text-2xl font-extrabold text-indigo-700">
          {result ? Number(result).toLocaleString("fa-IR") : "---"}{" "}
          {isDollarToRial ? "ریال" : "دلار"}
        </h2>
      </div>
    </div>
     );
    }