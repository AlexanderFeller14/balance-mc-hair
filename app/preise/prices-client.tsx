"use client";

import { useState } from "react";
import { pricesBalance, pricesMcHair } from "@/lib/site-data";

type PriceMode = "balance" | "mchair";

export function PricesClient() {
  const [mode, setMode] = useState<PriceMode>("balance");
  const data = mode === "balance" ? pricesBalance : pricesMcHair;

  return (
    <>
      <section className="mx-auto mt-8 w-full max-w-6xl px-5 md:px-8">
        <div className="inline-flex rounded-full border border-ink/10 bg-white p-1 shadow-soft">
          <button
            type="button"
            onClick={() => setMode("balance")}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              mode === "balance" ? "bg-ink text-cream" : "text-ink/70 hover:bg-ink/5"
            }`}
          >
            Coiffeur Balance
          </button>
          <button
            type="button"
            onClick={() => setMode("mchair")}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              mode === "mchair" ? "bg-ink text-cream" : "text-ink/70 hover:bg-ink/5"
            }`}
          >
            Coiffeur Mc Hair
          </button>
        </div>

      </section>

      <section className="mx-auto mt-6 grid w-full max-w-6xl gap-5 px-5 pb-2 md:grid-cols-2 md:px-8">
        {data.groups.map((group) => (
          <article key={group.title} className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
            <h2 className="font-display text-2xl text-ink">{group.title}</h2>
            <div className="mt-4 space-y-2">
              {group.items.map((item) => (
                <div
                  key={`${group.title}-${item.service}`}
                  className="flex items-start justify-between gap-4 border-b border-ink/8 pb-2 text-sm last:border-none"
                >
                  <p className="text-ink/75">{item.service}</p>
                  <p className="whitespace-nowrap font-semibold text-ink">{item.price}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
