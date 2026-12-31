export type Frame = {
  title: string;
  detail: string;
  cells: { label: string; value: string | number }[];
  active?: number[];
};

export type Control = {
  label: string;
  initial: number;
  options: [number, string][];
};

export type Exhibition = {
  visual:
    "timeline" | "machine" | "stack" | "bars" | "tree" | "network" | "matrix";
  controls: Control[];
  frames: (inputs: number[]) => Frame[];
  notes: [string, string][];
  source?: [string, string];
};

export function scene(
  title: string,
  detail: string,
  values: [string, string | number][],
  active?: number[],
): Frame {
  return {
    title,
    detail,
    cells: values.map(([label, value]) => ({ label, value })),
    active,
  };
}

export function choices(
  label: string,
  initial: number,
  names: string[],
): Control {
  return { label, initial, options: names.map((name, value) => [value, name]) };
}

export function numbers(
  label: string,
  initial: number,
  values: number[],
): Control {
  return {
    label,
    initial,
    options: values.map((value) => [value, String(value)]),
  };
}
