import rawLensData from "./lens-rules.json";

export const LENS_DATA = rawLensData;

export function generateStepOptions(max) {
  const options = [];
  for (let val = 0; val <= max + 0.001; val += 0.25) {
    const fixed = val.toFixed(2);
    options.push({
      value: fixed,
      label: val === 0 ? "0.00 (Không độ)" : `-${fixed}`,
    });
  }
  return options;
}

export const SPH_OPTIONS = generateStepOptions(10.0);
export const CYL_OPTIONS = generateStepOptions(4.0);

export function lookupLensPrescription(sph, cyl) {
  const sphFixed = Number(sph).toFixed(2);
  const cylFixed = Number(cyl).toFixed(2);
  const key = `${sphFixed}_${cylFixed}`;

  return (
    LENS_DATA[key] || {
      case: "Không xác định",
      chuan: "0.00",
      giam: "0.00",
      fine_e: "0.00",
      fine_l: "0.00",
      coarse_e: "0.00",
      coarse_l: "0.00",
      rec: "e",
      note: "",
    }
  );
}