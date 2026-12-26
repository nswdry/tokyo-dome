// 東京ドームの建築面積（m²）
const TOKYO_DOME_AREA = 46755;

// 各単位が何m²か
const UNITS = {
  m2: 1,
  ha: 10000,
  km2: 1000000,
  tsubo: 400 / 121,
};

export const UNIT_NAMES = Object.keys(UNITS);

export function toTokyoDome(area, unit = "m2") {
  if (!Number.isFinite(area) || area < 0) {
    throw new RangeError("面積は0以上の数値で指定してください");
  }
  if (!Object.hasOwn(UNITS, unit)) {
    throw new RangeError(
      `単位は ${UNIT_NAMES.join(", ")} のどれかで指定してください`,
    );
  }
  return (area * UNITS[unit]) / TOKYO_DOME_AREA;
}
