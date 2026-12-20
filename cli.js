#!/usr/bin/env node

import { toTokyoDome } from "./index.js";

const [area, unit = "m2"] = process.argv.slice(2);

if (area === undefined) {
  console.error("使い方: tokyo-dome <面積> [単位: m2 | ha | km2 | tsubo]");
  process.exit(1);
}

try {
  const count = toTokyoDome(Number(area), unit);
  console.log(
    `東京ドーム約${count.toLocaleString("ja-JP", { maximumFractionDigits: 2 })}個分です`,
  );
} catch (error) {
  console.error(`エラー: ${error.message}`);
  process.exit(1);
}
