// export default function Pricing() {
//   return (
//     <div className="text-center py-20">
//       <h1 className="text-4xl font-bold mb-6 text-primary">Pricing</h1>
//       <div className="flex justify-center gap-10">
//         <div className="p-6 border rounded-lg shadow-md dark:border-gray-700">
//           <h2 className="text-2xl font-semibold mb-4">Free</h2>
//           <p>✔️ Scan up to 1GB</p>
//           <p>✔️ Delete duplicates manually</p>
//           <p className="mt-4 font-bold">Free</p>
//         </div>
//         <div className="p-6 border rounded-lg shadow-md dark:border-gray-700">
//           <h2 className="text-2xl font-semibold mb-4">Pro</h2>
//           <p>✔️ Unlimited scans</p>
//           <p>✔️ Auto delete duplicates</p>
//           <p>✔️ Priority support</p>
//           <p className="mt-4 font-bold">$9.99 / month</p>
//         </div>
//       </div>
//     </div>
//   );
// }



// export default function Pricing() {
//   return (
//     <>
//       {/* Pricing Section */}
//       <section className="py-20 px-6 bg-gradient-to-b from-black to-neutral-900 dark:from-gray-100 dark:to-gray-200 text-center transition-colors">
//         <h1 className="text-4xl font-extrabold text-orange-500 mb-6">
//           Pricing Plans
//         </h1>
//         <p className="text-lg text-gray-300 dark:text-gray-700 max-w-2xl mx-auto mb-12">
//           Choose the plan that fits your storage cleanup needs. Start free or
//           unlock all features with Premium.
//         </p>

//         <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
//           {/* Free Plan */}
//           <div className="p-8 rounded-2xl bg-neutral-900 dark:bg-white shadow-lg border border-neutral-800 dark:border-gray-200">
//             <h2 className="text-2xl font-semibold text-orange-400 mb-4">Free</h2>
//             <p className="text-gray-300 dark:text-gray-700 mb-6">
//               Scan up to <strong>1MB</strong>, manual deletion only.
//             </p>
//             <div className="text-3xl font-bold text-white dark:text-black mb-6">
//               $0
//             </div>
//             <ul className="text-gray-300 dark:text-gray-700 space-y-2 mb-6">
//               <li>✅ Basic scanning</li>
//               <li>✅ Manual file deletion</li>
//               <li>❌ Auto cleanup</li>
//               <li>❌ Priority support</li>
//             </ul>
//             <button className="px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium">
//               Get Free
//             </button>
//           </div>

//           {/* Premium Plan */}
//           <div className="p-8 rounded-2xl bg-neutral-900 dark:bg-white shadow-lg border-2 border-orange-500">
//             <h2 className="text-2xl font-semibold text-orange-400 mb-4">
//               Premium
//             </h2>
//             <p className="text-gray-300 dark:text-gray-700 mb-6">
//               Unlimited file size, batch deletion, and priority support.
//             </p>
//             <div className="text-3xl font-bold text-white dark:text-black mb-6">
//               $4.99 <span className="text-lg font-medium">/mo</span>
//             </div>
//             <ul className="text-gray-300 dark:text-gray-700 space-y-2 mb-6">
//               <li>✅ Unlimited scans</li>
//               <li>✅ Auto cleanup</li>
//               <li>✅ Batch deletion</li>
//               <li>✅ Priority support</li>
//             </ul>
//             <button className="px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium">
//               Start Trial
//             </button>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }




// import { Check, X } from "lucide-react";

// export default function PricingCompare() {
//   const plans = [
//     {
//       name: "Free",
//       price: "$0",
//       time: "Scan up to 1MB",
//       features: [
//         { text: "Manual Duplicate Removal", available: true },
//         { text: "Basic Support", available: true },
//         { text: "Auto-Cleanup", available: false },
//         { text: "Unlimited Scan", available: false },
//       ],
//       highlight: false,
//     },
//     {
//       name: "Premium",
//       price: "$4.99/mo",
//       time: "Unlimited Scans",
//       features: [
//         { text: "Unlimited Duplicate Scan", available: true },
//         { text: "Auto-Cleanup", available: true },
//         { text: "Batch Deletion", available: true },
//         { text: "Priority Support", available: true },
//       ],
//       highlight: true, // highlight Premium
//     },
//   ];

//   return (
//     <section className="py-20 px-6 bg-gradient-to-b from-black to-neutral-900 dark:from-gray-100 dark:to-gray-200 transition-colors">
//       <h1 className="text-4xl font-extrabold text-center text-orange-500 mb-4">
//         Compare Plans
//       </h1>
//       <p className="text-center text-gray-400 mb-12">
//         Choose the plan that fits your needs.
//       </p>

//       <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
//         {plans.map((plan, i) => (
//           <div
//             key={i}
//             className={`p-6 rounded-2xl border transition transform hover:scale-105
//               ${plan.highlight ? "bg-neutral-800 border-orange-500 shadow-xl" : "bg-neutral-900 border-neutral-700"}`}
//           >
//             {/* Header */}
//             <div className="mb-6 text-center">
//               <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
//               <p className="text-sm text-gray-400">{plan.time}</p>
//               <p className="text-3xl font-extrabold mt-3 text-orange-400">{plan.price}</p>
//             </div>

//             {/* Features */}
//             <ul className="space-y-3 mb-6 text-left">
//               {plan.features.map((f, j) => (
//                 <li key={j} className="flex items-center gap-2">
//                   {f.available ? (
//                     <Check className="text-orange-400 w-5 h-5" />
//                   ) : (
//                     <X className="text-gray-500 w-5 h-5" />
//                   )}
//                   <span className={f.available ? "text-gray-200" : "text-gray-500 line-through"}>
//                     {f.text}
//                   </span>
//                 </li>
//               ))}
//             </ul>

//             {/* CTA */}
//             <button className="w-full py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium">
//               {plan.name === "Free" ? "Get Free" : "Go Premium"}
//             </button>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }








"use client";
import { useState } from "react";
import { Check } from "lucide-react";

export default function PricingPage() {
  const [billing, setBilling] = useState("monthly"); // monthly | yearly
  const [audience, setAudience] = useState("b2c"); // b2c | b2b

  const plans = {
    b2c: [
      {
        name: "Free",
        price: 0,
        features: ["Scan up to 500 images", "Basic duplicate detection", "Manual cleanup"],
        cta: "Start Free",
      },
      {
        name: "Pro",
        price: billing === "monthly" ? 9 : 90,
        features: [
          "Unlimited scans",
          "Faster detection",
          "Cloud integrations (Google Drive, Dropbox)",
        ],
        cta: "Go Pro",
        highlighted: true,
      },
      {
        name: "Premium",
        price: billing === "monthly" ? 19 : 190,
        features: ["All Pro features", "Batch auto-cleanup", "Priority support"],
        cta: "Get Premium",
      },
    ],
    b2b: [
      {
        name: "Business",
        price: billing === "monthly" ? 49 : 490,
        features: [
          "5 Team accounts",
          "Advanced reports",
          "Cloud storage optimization",
          "Priority email support",
        ],
        cta: "Start Business",
        highlighted: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        features: [
          "Unlimited users",
          "Dedicated account manager",
          "API access",
          "SLA & custom integrations",
        ],
        cta: "Contact Sales",
      },
    ],
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-gray-50 dark:from-neutral-950 dark:to-neutral-900 transition-colors">
      <h1 className="text-4xl font-extrabold text-center text-orange-500 mb-6">
        Pricing Plans
      </h1>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-10">
        Choose the plan that best fits your needs.
      </p>

      {/* Audience Tabs */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => setAudience("b2c")}
          className={`px-6 py-2 rounded-lg font-medium ${
            audience === "b2c"
              ? "bg-orange-500 text-white"
              : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
          }`}
        >
          For Individuals
        </button>
        <button
          onClick={() => setAudience("b2b")}
          className={`px-6 py-2 rounded-lg font-medium ${
            audience === "b2b"
              ? "bg-orange-500 text-white"
              : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
          }`}
        >
          For Businesses
        </button>
      </div>

      {/* Billing Toggle */}
      <div className="flex justify-center items-center gap-4 mb-12">
        <span className={billing === "monthly" ? "font-bold text-orange-500" : ""}>
          Monthly
        </span>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={billing === "yearly"}
            onChange={() =>
              setBilling(billing === "monthly" ? "yearly" : "monthly")
            }
          />
          <div className="w-14 h-7 bg-gray-300 peer-checked:bg-orange-500 rounded-full peer transition-colors"></div>
          <div className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full shadow-md peer-checked:translate-x-7 transform transition-transform"></div>
        </label>
        <span className={billing === "yearly" ? "font-bold text-orange-500" : ""}>
          Yearly <span className="text-xs text-green-500">(Save 20%)</span>
        </span>
      </div>

      {/* Plans */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans[audience].map((plan, idx) => (
          <div
            key={idx}
            className={`p-6 rounded-2xl shadow-lg border ${
              plan.highlighted
                ? "border-orange-500 bg-orange-50 dark:bg-neutral-800"
                : "border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900"
            }`}
          >
            <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
            <p className="text-3xl font-extrabold mb-6">
              {typeof plan.price === "number"
                ? `$${plan.price}${
                    billing === "monthly" ? "/mo" : "/yr"
                  }`
                : plan.price}
            </p>
            <ul className="space-y-3 mb-6 text-gray-700 dark:text-gray-300">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-orange-500" />
                  {feature}
                </li>
              ))}
            </ul>
            <button
              className={`w-full px-6 py-3 rounded-lg font-medium ${
                plan.highlighted
                  ? "bg-orange-600 text-white hover:bg-orange-700"
                  : "bg-gray-800 dark:bg-gray-700 text-white hover:bg-gray-900"
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
