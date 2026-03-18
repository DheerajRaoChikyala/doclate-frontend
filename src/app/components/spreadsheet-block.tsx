import React, { useState, useRef, useCallback, useEffect, useMemo, useImperativeHandle, forwardRef } from "react";
import {
  Plus,
  Trash2,
  X,
  ChevronDown,
  Type,
  Sigma,
  ArrowDown,
  ArrowUp,
  ChevronRight,
  Sparkles,
  Copy,
  ClipboardPaste,
  SortAsc,
  SortDesc,
  Search,
  GripHorizontal,
  Bold,
  Italic,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Hash,
  DollarSign,
  Percent,
} from "lucide-react";
import { toast } from "sonner";

// ─── Types ───
type CellFormat = "text" | "number" | "currency" | "percentage" | "date";
type CellAlign = "left" | "center" | "right";

interface CellData {
  raw: string;
  computed?: string;
  format: CellFormat;
  bold?: boolean;
  italic?: boolean;
  align?: CellAlign;
  bg?: string;
  textColor?: string;
}

interface CellRef {
  row: number;
  col: number;
}

interface SpreadsheetState {
  cells: Record<string, CellData>;
  colCount: number;
  rowCount: number;
  colWidths: number[];
  frozenRows: number;
  frozenCols: number;
}

interface HistoryEntry {
  cells: Record<string, CellData>;
  colCount: number;
  rowCount: number;
  colWidths: number[];
}

// ─── Imperative handle ───
export interface SpreadsheetHandle {
  undo: () => void;
  redo: () => void;
  toggleBold: () => void;
  toggleItalic: () => void;
  setAlign: (a: CellAlign) => void;
  setFormat: (f: CellFormat) => void;
  addRow: () => void;
  addColumn: () => void;
  deleteSelectedRow: () => void;
  deleteSelectedCol: () => void;
  handleCopy: () => void;
  handlePaste: () => void;
  importData: () => void;
  exportAs: (fmt: "csv" | "tsv" | "json" | "xlsx-csv") => void;
  toggleSearch: () => void;
  toggleFuncHelper: () => void;
  getActiveFormat: () => CellFormat | null;
  getActiveBold: () => boolean;
  getActiveItalic: () => boolean;
  getActiveAlign: () => CellAlign | null;
  setFrozenRows: (n: number) => void;
  setFrozenCols: (n: number) => void;
  getFrozenRows: () => number;
  getFrozenCols: () => number;
  getSelectedChartData: () => { labels: string[]; series: { name: string; values: number[] }[] } | null;
  hasSelection: () => boolean;
}

// ─── Helpers ───
const colLabel = (i: number): string => {
  let label = "";
  let n = i;
  while (n >= 0) {
    label = String.fromCharCode(65 + (n % 26)) + label;
    n = Math.floor(n / 26) - 1;
  }
  return label;
};

const cellKey = (row: number, col: number) => `${colLabel(col)}${row + 1}`;

const parseCellRef = (ref: string): CellRef | null => {
  const match = ref.match(/^([A-Z]+)(\d+)$/);
  if (!match) return null;
  const colStr = match[1];
  const rowNum = parseInt(match[2], 10) - 1;
  let col = 0;
  for (let i = 0; i < colStr.length; i++) {
    col = col * 26 + (colStr.charCodeAt(i) - 64);
  }
  return { row: rowNum, col: col - 1 };
};

const parseRange = (range: string): CellRef[] => {
  const parts = range.split(":");
  if (parts.length !== 2) return [];
  const start = parseCellRef(parts[0].trim());
  const end = parseCellRef(parts[1].trim());
  if (!start || !end) return [];
  const refs: CellRef[] = [];
  for (let r = Math.min(start.row, end.row); r <= Math.max(start.row, end.row); r++) {
    for (let c = Math.min(start.col, end.col); c <= Math.max(start.col, end.col); c++) {
      refs.push({ row: r, col: c });
    }
  }
  return refs;
};

// ─── Formula Engine (40+ functions) ───
function evaluateFormula(formula: string, cells: Record<string, CellData>, visited: Set<string> = new Set()): string {
  const expr = formula.slice(1).trim().toUpperCase();
  const selfKey = formula;
  if (visited.has(selfKey)) return "#CIRC!";
  visited.add(selfKey);

  const getValues = (arg: string): number[] => {
    arg = arg.trim();
    if (arg.includes(":")) {
      return parseRange(arg)
        .map((ref) => {
          const key = cellKey(ref.row, ref.col);
          const cell = cells[key];
          if (!cell) return NaN;
          const val = cell.raw.startsWith("=")
            ? parseFloat(evaluateFormula(cell.raw, cells, new Set(visited)))
            : parseFloat(cell.raw);
          return val;
        })
        .filter((v) => !isNaN(v));
    }
    const ref = parseCellRef(arg);
    if (ref) {
      const key = cellKey(ref.row, ref.col);
      const cell = cells[key];
      if (!cell) return [];
      const val = cell.raw.startsWith("=")
        ? parseFloat(evaluateFormula(cell.raw, cells, new Set(visited)))
        : parseFloat(cell.raw);
      return isNaN(val) ? [] : [val];
    }
    const num = parseFloat(arg);
    return isNaN(num) ? [] : [num];
  };

  const getCellString = (arg: string): string => {
    arg = arg.trim();
    const ref = parseCellRef(arg);
    if (ref) {
      const key = cellKey(ref.row, ref.col);
      const cell = cells[key];
      if (!cell) return "";
      return cell.raw.startsWith("=") ? evaluateFormula(cell.raw, cells, new Set(visited)) : cell.raw;
    }
    if ((arg.startsWith('"') && arg.endsWith('"')) || (arg.startsWith("'") && arg.endsWith("'"))) {
      return arg.slice(1, -1);
    }
    return arg;
  };

  const funcMatch = expr.match(/^(\w+)\((.+)\)$/);
  if (funcMatch) {
    const funcName = funcMatch[1];
    const argsRaw = funcMatch[2];

    const splitArgs = (s: string): string[] => {
      const args: string[] = [];
      let depth = 0;
      let current = "";
      for (const ch of s) {
        if (ch === "(") depth++;
        else if (ch === ")") depth--;
        else if (ch === "," && depth === 0) {
          args.push(current.trim());
          current = "";
          continue;
        }
        current += ch;
      }
      if (current.trim()) args.push(current.trim());
      return args;
    };

    const args = splitArgs(argsRaw);

    switch (funcName) {
      case "SUM": {
        const vals = args.flatMap(getValues);
        return String(vals.reduce((a, b) => a + b, 0));
      }
      case "AVERAGE":
      case "AVG": {
        const vals = args.flatMap(getValues);
        return vals.length ? String(vals.reduce((a, b) => a + b, 0) / vals.length) : "#DIV/0!";
      }
      case "MEDIAN": {
        const vals = args.flatMap(getValues).sort((a, b) => a - b);
        if (!vals.length) return "#N/A";
        const mid = Math.floor(vals.length / 2);
        return vals.length % 2 === 0 ? String((vals[mid - 1] + vals[mid]) / 2) : String(vals[mid]);
      }
      case "COUNT": {
        const vals = args.flatMap(getValues);
        return String(vals.length);
      }
      case "COUNTA": {
        let count = 0;
        for (const arg of args) {
          if (arg.includes(":")) {
            for (const ref of parseRange(arg)) {
              const cell = cells[cellKey(ref.row, ref.col)];
              if (cell && cell.raw.trim()) count++;
            }
          } else {
            const ref = parseCellRef(arg);
            if (ref) {
              const cell = cells[cellKey(ref.row, ref.col)];
              if (cell && cell.raw.trim()) count++;
            }
          }
        }
        return String(count);
      }
      case "COUNTBLANK": {
        let count = 0;
        for (const arg of args) {
          if (arg.includes(":")) {
            for (const ref of parseRange(arg)) {
              const cell = cells[cellKey(ref.row, ref.col)];
              if (!cell || !cell.raw.trim()) count++;
            }
          }
        }
        return String(count);
      }
      case "MIN": {
        const vals = args.flatMap(getValues);
        return vals.length ? String(Math.min(...vals)) : "#N/A";
      }
      case "MAX": {
        const vals = args.flatMap(getValues);
        return vals.length ? String(Math.max(...vals)) : "#N/A";
      }
      case "ABS": {
        const vals = getValues(args[0]);
        return vals.length ? String(Math.abs(vals[0])) : "#VALUE!";
      }
      case "ROUND": {
        const vals = getValues(args[0]);
        const decimals = args[1] ? getValues(args[1])[0] || 0 : 0;
        return vals.length ? String(Math.round(vals[0] * 10 ** decimals) / 10 ** decimals) : "#VALUE!";
      }
      case "ROUNDUP": {
        const vals = getValues(args[0]);
        const d = args[1] ? getValues(args[1])[0] || 0 : 0;
        return vals.length ? String(Math.ceil(vals[0] * 10 ** d) / 10 ** d) : "#VALUE!";
      }
      case "ROUNDDOWN": {
        const vals = getValues(args[0]);
        const d = args[1] ? getValues(args[1])[0] || 0 : 0;
        return vals.length ? String(Math.floor(vals[0] * 10 ** d) / 10 ** d) : "#VALUE!";
      }
      case "CEILING": {
        const vals = getValues(args[0]);
        const sig = args[1] ? getValues(args[1])[0] || 1 : 1;
        return vals.length ? String(Math.ceil(vals[0] / sig) * sig) : "#VALUE!";
      }
      case "FLOOR": {
        const vals = getValues(args[0]);
        const sig = args[1] ? getValues(args[1])[0] || 1 : 1;
        return vals.length ? String(Math.floor(vals[0] / sig) * sig) : "#VALUE!";
      }
      case "POWER":
      case "POW": {
        const base = getValues(args[0]);
        const exp = getValues(args[1]);
        return base.length && exp.length ? String(Math.pow(base[0], exp[0])) : "#VALUE!";
      }
      case "SQRT": {
        const vals = getValues(args[0]);
        return vals.length ? (vals[0] < 0 ? "#NUM!" : String(Math.sqrt(vals[0]))) : "#VALUE!";
      }
      case "LOG": {
        const vals = getValues(args[0]);
        const base = args[1] ? getValues(args[1])[0] || 10 : 10;
        return vals.length ? (vals[0] <= 0 ? "#NUM!" : String(Math.log(vals[0]) / Math.log(base))) : "#VALUE!";
      }
      case "LN": {
        const vals = getValues(args[0]);
        return vals.length ? (vals[0] <= 0 ? "#NUM!" : String(Math.log(vals[0]))) : "#VALUE!";
      }
      case "EXP": {
        const vals = getValues(args[0]);
        return vals.length ? String(Math.exp(vals[0])) : "#VALUE!";
      }
      case "SIGN": {
        const vals = getValues(args[0]);
        return vals.length ? String(Math.sign(vals[0])) : "#VALUE!";
      }
      case "PI": return String(Math.PI);
      case "RAND": return String(Math.random());
      case "RANDBETWEEN": {
        const lo = getValues(args[0])[0] || 0;
        const hi = getValues(args[1])[0] || 1;
        return String(Math.floor(Math.random() * (hi - lo + 1)) + lo);
      }
      case "IF": {
        const condStr = args[0]?.trim() || "";
        let condResult = false;
        const compMatch = condStr.match(/^(.+?)\s*(>=|<=|<>|!=|>|<|=)\s*(.+)$/);
        if (compMatch) {
          const lVals = getValues(compMatch[1]);
          const rVals = getValues(compMatch[3]);
          const l = lVals[0] ?? 0;
          const r = rVals[0] ?? 0;
          switch (compMatch[2]) {
            case ">": condResult = l > r; break;
            case "<": condResult = l < r; break;
            case ">=": condResult = l >= r; break;
            case "<=": condResult = l <= r; break;
            case "=": condResult = l === r; break;
            case "<>": case "!=": condResult = l !== r; break;
          }
        } else {
          const vals = getValues(condStr);
          condResult = vals.length > 0 && vals[0] !== 0;
        }
        const trueArg = args[1] || "0";
        const falseArg = args[2] || "0";
        const chosenArg = condResult ? trueArg : falseArg;
        const chosenRef = parseCellRef(chosenArg.trim());
        if (chosenRef) return getCellString(chosenArg.trim());
        const chosenNum = parseFloat(chosenArg.trim());
        if (!isNaN(chosenNum)) return String(chosenNum);
        return getCellString(chosenArg.trim());
      }
      case "IFERROR": {
        try {
          const result = getCellString(args[0]);
          if (result.startsWith("#")) return getCellString(args[1] || "0");
          return result;
        } catch (_e) {
          return getCellString(args[1] || "0");
        }
      }
      case "AND": {
        for (const a of args) {
          const v = getValues(a);
          if (!v.length || v[0] === 0) return "FALSE";
        }
        return "TRUE";
      }
      case "OR": {
        for (const a of args) {
          const v = getValues(a);
          if (v.length && v[0] !== 0) return "TRUE";
        }
        return "FALSE";
      }
      case "NOT": {
        const v = getValues(args[0]);
        return v.length && v[0] !== 0 ? "FALSE" : "TRUE";
      }
      case "CHOOSE": {
        const idx = Math.floor(getValues(args[0])[0] || 0);
        if (idx < 1 || idx >= args.length) return "#VALUE!";
        return getCellString(args[idx]);
      }
      case "CONCAT":
      case "CONCATENATE": return args.map((a) => getCellString(a)).join("");
      case "TEXTJOIN": {
        const delim = getCellString(args[0]);
        const ignoreEmpty = getCellString(args[1]).toUpperCase() === "TRUE";
        const vals = args.slice(2).map((a) => getCellString(a));
        return (ignoreEmpty ? vals.filter((v) => v.trim()) : vals).join(delim);
      }
      case "LEFT": {
        const str = getCellString(args[0]);
        const n = args[1] ? (getValues(args[1])[0] || 1) : 1;
        return str.slice(0, n);
      }
      case "RIGHT": {
        const str = getCellString(args[0]);
        const n = args[1] ? (getValues(args[1])[0] || 1) : 1;
        return str.slice(-n);
      }
      case "MID": {
        const str = getCellString(args[0]);
        const start = (getValues(args[1])[0] || 1) - 1;
        const len = getValues(args[2])[0] || 1;
        return str.slice(start, start + len);
      }
      case "LEN": return String(getCellString(args[0]).length);
      case "UPPER": return getCellString(args[0]).toUpperCase();
      case "LOWER": return getCellString(args[0]).toLowerCase();
      case "PROPER": return getCellString(args[0]).replace(/\w\S*/g, (t) => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase());
      case "TRIM": return getCellString(args[0]).trim();
      case "SUBSTITUTE": {
        const str = getCellString(args[0]);
        const oldStr = getCellString(args[1]);
        const newStr = getCellString(args[2]);
        return str.split(oldStr).join(newStr);
      }
      case "REPLACE": {
        const str = getCellString(args[0]);
        const start = (getValues(args[1])[0] || 1) - 1;
        const numChars = getValues(args[2])[0] || 0;
        const newText = getCellString(args[3]);
        return str.slice(0, start) + newText + str.slice(start + numChars);
      }
      case "REPT": {
        const str = getCellString(args[0]);
        const n = getValues(args[1])[0] || 0;
        return str.repeat(Math.max(0, Math.floor(n)));
      }
      case "FIND":
      case "SEARCH": {
        const needle = getCellString(args[0]);
        const haystack = getCellString(args[1]);
        const start = args[2] ? (getValues(args[2])[0] || 1) - 1 : 0;
        const idx = funcName === "FIND" ? haystack.indexOf(needle, start) : haystack.toLowerCase().indexOf(needle.toLowerCase(), start);
        return idx >= 0 ? String(idx + 1) : "#VALUE!";
      }
      case "VALUE": {
        const str = getCellString(args[0]).replace(/[₹,%\s]/g, "");
        const n = parseFloat(str);
        return isNaN(n) ? "#VALUE!" : String(n);
      }
      case "TEXT": {
        const val = getValues(args[0])[0];
        const fmt = getCellString(args[1]);
        if (isNaN(val)) return "#VALUE!";
        if (fmt === "0.00") return val.toFixed(2);
        if (fmt === "0%") return `${(val * 100).toFixed(0)}%`;
        if (fmt === "0.0%") return `${(val * 100).toFixed(1)}%`;
        if (fmt === "#,##0") return val.toLocaleString("en-IN", { maximumFractionDigits: 0 });
        if (fmt === "#,##0.00") return val.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        return String(val);
      }
      case "ISNUMBER": {
        const v = getCellString(args[0]);
        return isNaN(parseFloat(v)) ? "FALSE" : "TRUE";
      }
      case "ISTEXT": {
        const v = getCellString(args[0]);
        return isNaN(parseFloat(v)) ? "TRUE" : "FALSE";
      }
      case "ISBLANK": {
        const ref = parseCellRef(args[0]?.trim() || "");
        if (!ref) return "TRUE";
        const cell = cells[cellKey(ref.row, ref.col)];
        return !cell || !cell.raw.trim() ? "TRUE" : "FALSE";
      }
      case "NOW": return new Date().toLocaleString();
      case "TODAY": return new Date().toISOString().split("T")[0];
      case "YEAR": {
        const d = new Date(getCellString(args[0]));
        return isNaN(d.getTime()) ? "#VALUE!" : String(d.getFullYear());
      }
      case "MONTH": {
        const d = new Date(getCellString(args[0]));
        return isNaN(d.getTime()) ? "#VALUE!" : String(d.getMonth() + 1);
      }
      case "DAY": {
        const d = new Date(getCellString(args[0]));
        return isNaN(d.getTime()) ? "#VALUE!" : String(d.getDate());
      }
      case "HOUR": {
        const d = new Date(getCellString(args[0]));
        return isNaN(d.getTime()) ? "#VALUE!" : String(d.getHours());
      }
      case "MINUTE": {
        const d = new Date(getCellString(args[0]));
        return isNaN(d.getTime()) ? "#VALUE!" : String(d.getMinutes());
      }
      case "SECOND": {
        const d = new Date(getCellString(args[0]));
        return isNaN(d.getTime()) ? "#VALUE!" : String(d.getSeconds());
      }
      case "DATE": {
        const y = getValues(args[0])[0] || 2026;
        const m = getValues(args[1])[0] || 1;
        const d = getValues(args[2])[0] || 1;
        return new Date(y, m - 1, d).toISOString().split("T")[0];
      }
      case "DATEDIF": {
        const d1 = new Date(getCellString(args[0]));
        const d2 = new Date(getCellString(args[1]));
        const unit = getCellString(args[2]).toUpperCase();
        if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return "#VALUE!";
        const diffMs = d2.getTime() - d1.getTime();
        const diffDays = Math.floor(diffMs / 86400000);
        if (unit === "D") return String(diffDays);
        if (unit === "M") return String(Math.floor(diffDays / 30));
        if (unit === "Y") return String(Math.floor(diffDays / 365));
        return "#VALUE!";
      }
      case "INT": {
        const vals = getValues(args[0]);
        return vals.length ? String(Math.floor(vals[0])) : "#VALUE!";
      }
      case "MOD": {
        const a = getValues(args[0]);
        const b = getValues(args[1]);
        return a.length && b.length ? (b[0] === 0 ? "#DIV/0!" : String(a[0] % b[0])) : "#VALUE!";
      }
      case "PRODUCT": {
        const vals = args.flatMap(getValues);
        return vals.length ? String(vals.reduce((a, b) => a * b, 1)) : "0";
      }
      case "STDEV": {
        const vals = args.flatMap(getValues);
        if (vals.length < 2) return "#N/A";
        const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
        const variance = vals.reduce((s, v) => s + (v - mean) ** 2, 0) / (vals.length - 1);
        return String(Math.sqrt(variance));
      }
      case "LARGE": {
        const vals = args[0].includes(":") ? getValues(args[0]) : args.flatMap(getValues);
        const k = getValues(args[1] || "1")[0] || 1;
        const sorted = [...vals].sort((a, b) => b - a);
        return k <= sorted.length ? String(sorted[k - 1]) : "#NUM!";
      }
      case "SMALL": {
        const vals = args[0].includes(":") ? getValues(args[0]) : args.flatMap(getValues);
        const k = getValues(args[1] || "1")[0] || 1;
        const sorted = [...vals].sort((a, b) => a - b);
        return k <= sorted.length ? String(sorted[k - 1]) : "#NUM!";
      }
      case "SUMIF": {
        if (args.length < 2) return "#VALUE!";
        const rangeRefs = parseRange(args[0]);
        const criteriaStr = args[1].trim().replace(/"/g, "");
        const sumRangeRefs = args[2] ? parseRange(args[2]) : rangeRefs;
        let sum = 0;
        for (let i = 0; i < rangeRefs.length; i++) {
          const cell = cells[cellKey(rangeRefs[i].row, rangeRefs[i].col)];
          const cellVal = cell ? (cell.raw.startsWith("=") ? evaluateFormula(cell.raw, cells, new Set(visited)) : cell.raw) : "";
          const criteriaMatch = criteriaStr.match(/^(>=|<=|<>|!=|>|<|=)?(.+)$/);
          if (!criteriaMatch) continue;
          const op = criteriaMatch[1] || "=";
          const cmpVal = criteriaMatch[2];
          const cellNum = parseFloat(cellVal);
          const cmpNum = parseFloat(cmpVal);
          let matches = false;
          if (!isNaN(cellNum) && !isNaN(cmpNum)) {
            switch (op) {
              case ">": matches = cellNum > cmpNum; break;
              case "<": matches = cellNum < cmpNum; break;
              case ">=": matches = cellNum >= cmpNum; break;
              case "<=": matches = cellNum <= cmpNum; break;
              case "=": matches = cellNum === cmpNum; break;
              case "<>": case "!=": matches = cellNum !== cmpNum; break;
            }
          } else {
            matches = op === "=" ? cellVal === cmpVal : cellVal !== cmpVal;
          }
          if (matches && i < sumRangeRefs.length) {
            const sumCell = cells[cellKey(sumRangeRefs[i].row, sumRangeRefs[i].col)];
            const val = sumCell ? parseFloat(sumCell.raw.startsWith("=") ? evaluateFormula(sumCell.raw, cells, new Set(visited)) : sumCell.raw) : NaN;
            if (!isNaN(val)) sum += val;
          }
        }
        return String(sum);
      }
      case "SUMPRODUCT": {
        if (args.length < 2) return "#VALUE!";
        const ranges = args.map((a) => parseRange(a).map((ref) => {
          const cell = cells[cellKey(ref.row, ref.col)];
          if (!cell) return 0;
          const v = cell.raw.startsWith("=") ? parseFloat(evaluateFormula(cell.raw, cells, new Set(visited))) : parseFloat(cell.raw);
          return isNaN(v) ? 0 : v;
        }));
        const len = Math.min(...ranges.map((r) => r.length));
        let sum = 0;
        for (let i = 0; i < len; i++) {
          let prod = 1;
          for (const r of ranges) prod *= r[i];
          sum += prod;
        }
        return String(sum);
      }
      case "AVERAGEIF": {
        if (args.length < 2) return "#VALUE!";
        const rangeRefs = parseRange(args[0]);
        const criteriaStr = args[1].trim().replace(/"/g, "");
        const avgRangeRefs = args[2] ? parseRange(args[2]) : rangeRefs;
        let sum = 0, count = 0;
        for (let i = 0; i < rangeRefs.length; i++) {
          const cell = cells[cellKey(rangeRefs[i].row, rangeRefs[i].col)];
          const cellVal = cell ? (cell.raw.startsWith("=") ? evaluateFormula(cell.raw, cells, new Set(visited)) : cell.raw) : "";
          const criteriaMatch = criteriaStr.match(/^(>=|<=|<>|!=|>|<|=)?(.+)$/);
          if (!criteriaMatch) continue;
          const op = criteriaMatch[1] || "=";
          const cmpVal = criteriaMatch[2];
          const cellNum = parseFloat(cellVal);
          const cmpNum = parseFloat(cmpVal);
          let matches = false;
          if (!isNaN(cellNum) && !isNaN(cmpNum)) {
            switch (op) {
              case ">": matches = cellNum > cmpNum; break;
              case "<": matches = cellNum < cmpNum; break;
              case ">=": matches = cellNum >= cmpNum; break;
              case "<=": matches = cellNum <= cmpNum; break;
              case "=": matches = cellNum === cmpNum; break;
              case "<>": case "!=": matches = cellNum !== cmpNum; break;
            }
          } else {
            matches = op === "=" ? cellVal === cmpVal : cellVal !== cmpVal;
          }
          if (matches && i < avgRangeRefs.length) {
            const avgCell = cells[cellKey(avgRangeRefs[i].row, avgRangeRefs[i].col)];
            const val = avgCell ? parseFloat(avgCell.raw.startsWith("=") ? evaluateFormula(avgCell.raw, cells, new Set(visited)) : avgCell.raw) : NaN;
            if (!isNaN(val)) { sum += val; count++; }
          }
        }
        return count > 0 ? String(sum / count) : "#DIV/0!";
      }
      case "COUNTIF": {
        if (args.length < 2) return "#VALUE!";
        const rangeRefs = parseRange(args[0]);
        const criteriaStr = args[1].trim().replace(/"/g, "");
        let count = 0;
        for (const ref of rangeRefs) {
          const cell = cells[cellKey(ref.row, ref.col)];
          const cellVal = cell ? (cell.raw.startsWith("=") ? evaluateFormula(cell.raw, cells, new Set(visited)) : cell.raw) : "";
          const criteriaMatch = criteriaStr.match(/^(>=|<=|<>|!=|>|<|=)?(.+)$/);
          if (!criteriaMatch) continue;
          const op = criteriaMatch[1] || "=";
          const cmpVal = criteriaMatch[2];
          const cellNum = parseFloat(cellVal);
          const cmpNum = parseFloat(cmpVal);
          let matches = false;
          if (!isNaN(cellNum) && !isNaN(cmpNum)) {
            switch (op) {
              case ">": matches = cellNum > cmpNum; break;
              case "<": matches = cellNum < cmpNum; break;
              case ">=": matches = cellNum >= cmpNum; break;
              case "<=": matches = cellNum <= cmpNum; break;
              case "=": matches = cellNum === cmpNum; break;
              case "<>": case "!=": matches = cellNum !== cmpNum; break;
            }
          } else {
            matches = op === "=" ? cellVal === cmpVal : cellVal !== cmpVal;
          }
          if (matches) count++;
        }
        return String(count);
      }
      default:
        return `#NAME? (${funcName})`;
    }
  }

  // Simple arithmetic
  try {
    let evalStr = expr;
    evalStr = evalStr.replace(/[A-Z]+\d+/g, (match) => {
      const ref = parseCellRef(match);
      if (!ref) return "0";
      const key = cellKey(ref.row, ref.col);
      const cell = cells[key];
      if (!cell) return "0";
      if (cell.raw.startsWith("=")) {
        const val = evaluateFormula(cell.raw, cells, new Set(visited));
        const num = parseFloat(val);
        return isNaN(num) ? "0" : String(num);
      }
      const num = parseFloat(cell.raw);
      return isNaN(num) ? "0" : String(num);
    });
    if (/^[\d+\-*/().%\s]+$/.test(evalStr)) {
      const result = Function(`"use strict"; return (${evalStr})`)();
      if (typeof result === "number" && isFinite(result)) {
        return String(Math.round(result * 1e10) / 1e10);
      }
      return "#ERROR!";
    }
    return "#ERROR!";
  } catch (_e) {
    return "#ERROR!";
  }
}

// ─── Format display value ───
function formatCellValue(raw: string, computed: string | undefined, format: CellFormat): string {
  const value = computed ?? raw;
  if (!value) return "";
  if (value.startsWith("#")) return value;
  const num = parseFloat(value);
  switch (format) {
    case "currency":
      return isNaN(num) ? value : `₹${num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    case "percentage":
      return isNaN(num) ? value : `${(num * 100).toFixed(1)}%`;
    case "number":
      return isNaN(num) ? value : num.toLocaleString("en-IN", { maximumFractionDigits: 4 });
    case "date":
      if (!isNaN(num)) return value;
      try { return new Date(value).toLocaleDateString("en-IN"); } catch (_e) { return value; }
    default:
      return value;
  }
}

// ─── Default initial data ───
function createInitialState(rows = 12, cols = 8): SpreadsheetState {
  const cells: Record<string, CellData> = {};
  const headers = ["Item Description", "HSN/SAC", "Qty", "Unit", "Rate", "Taxable Amt", "GST %", "Total"];
  const sampleData = [
    ["Web Development Services", "998314", "1", "Nos", "85000", "85000", "18", "=F2*(1+G2/100)"],
    ["UI/UX Design", "998397", "40", "Hrs", "2500", "=C3*E3", "18", "=F3*(1+G3/100)"],
    ["Cloud Hosting (Annual)", "998315", "1", "Nos", "36000", "36000", "18", "=F4*(1+G4/100)"],
    ["SSL Certificate", "998316", "2", "Nos", "4500", "=C5*E5", "18", "=F5*(1+G5/100)"],
    ["Domain Registration", "998315", "3", "Nos", "1200", "=C6*E6", "18", "=F6*(1+G6/100)"],
  ];

  headers.forEach((h, c) => {
    cells[cellKey(0, c)] = { raw: h, format: "text", bold: true, align: c >= 2 ? "right" : "left", bg: "#f1f5f9" };
  });

  sampleData.forEach((row, r) => {
    row.forEach((val, c) => {
      const format: CellFormat = [4, 5, 7].includes(c) ? "currency" : c === 6 ? "percentage" : c === 2 ? "number" : "text";
      cells[cellKey(r + 1, c)] = { raw: val, format, align: c >= 2 ? "right" : "left" };
    });
  });

  const sumRowIdx = sampleData.length + 2;
  cells[cellKey(sumRowIdx, 4)] = { raw: "Subtotal", format: "text", bold: true, align: "right" };
  cells[cellKey(sumRowIdx, 5)] = { raw: `=SUM(F2:F${sampleData.length + 1})`, format: "currency", bold: true, align: "right" };
  cells[cellKey(sumRowIdx, 7)] = { raw: `=SUM(H2:H${sampleData.length + 1})`, format: "currency", bold: true, align: "right" };
  cells[cellKey(sumRowIdx + 1, 4)] = { raw: "CGST (9%)", format: "text", align: "right" };
  cells[cellKey(sumRowIdx + 1, 7)] = { raw: `=ROUND(H${sumRowIdx + 1}*0.09/(1+0.18),2)`, format: "currency", align: "right" };
  cells[cellKey(sumRowIdx + 2, 4)] = { raw: "SGST (9%)", format: "text", align: "right" };
  cells[cellKey(sumRowIdx + 2, 7)] = { raw: `=H${sumRowIdx + 2}`, format: "currency", align: "right" };
  cells[cellKey(sumRowIdx + 3, 4)] = { raw: "Grand Total", format: "text", bold: true, align: "right", bg: "#eef2ff" };
  cells[cellKey(sumRowIdx + 3, 7)] = { raw: `=H${sumRowIdx + 1}`, format: "currency", bold: true, align: "right", bg: "#eef2ff" };

  return {
    cells,
    colCount: Math.max(cols, headers.length),
    rowCount: Math.max(rows, sampleData.length + 7),
    colWidths: headers.map((_, i) => i === 0 ? 200 : i === 1 ? 90 : 100),
    frozenRows: 1,
    frozenCols: 0,
  };
}

// ─── Function reference data ───
const FUNCTIONS = [
  { name: "SUM", syntax: "SUM(range)", desc: "Adds all numbers", example: "=SUM(A1:A10)", cat: "Math" },
  { name: "AVERAGE", syntax: "AVERAGE(range)", desc: "Mean of values", example: "=AVERAGE(B2:B6)", cat: "Math" },
  { name: "MEDIAN", syntax: "MEDIAN(range)", desc: "Middle value", example: "=MEDIAN(A1:A10)", cat: "Math" },
  { name: "COUNT", syntax: "COUNT(range)", desc: "Count numbers", example: "=COUNT(A1:A10)", cat: "Math" },
  { name: "COUNTA", syntax: "COUNTA(range)", desc: "Count non-empty", example: "=COUNTA(A1:A10)", cat: "Math" },
  { name: "COUNTBLANK", syntax: "COUNTBLANK(range)", desc: "Count empty cells", example: "=COUNTBLANK(A1:A10)", cat: "Math" },
  { name: "MIN", syntax: "MIN(range)", desc: "Smallest value", example: "=MIN(C2:C8)", cat: "Math" },
  { name: "MAX", syntax: "MAX(range)", desc: "Largest value", example: "=MAX(C2:C8)", cat: "Math" },
  { name: "PRODUCT", syntax: "PRODUCT(range)", desc: "Multiply all values", example: "=PRODUCT(A1:A5)", cat: "Math" },
  { name: "STDEV", syntax: "STDEV(range)", desc: "Standard deviation", example: "=STDEV(B1:B20)", cat: "Math" },
  { name: "LARGE", syntax: "LARGE(range, k)", desc: "Kth largest", example: "=LARGE(A1:A10, 2)", cat: "Math" },
  { name: "SMALL", syntax: "SMALL(range, k)", desc: "Kth smallest", example: "=SMALL(A1:A10, 3)", cat: "Math" },
  { name: "ABS", syntax: "ABS(value)", desc: "Absolute value", example: "=ABS(A1)", cat: "Math" },
  { name: "ROUND", syntax: "ROUND(val, d)", desc: "Round to N decimals", example: "=ROUND(A1, 2)", cat: "Math" },
  { name: "ROUNDUP", syntax: "ROUNDUP(val, d)", desc: "Round up", example: "=ROUNDUP(3.14, 1)", cat: "Math" },
  { name: "ROUNDDOWN", syntax: "ROUNDDOWN(val, d)", desc: "Round down", example: "=ROUNDDOWN(3.99, 0)", cat: "Math" },
  { name: "CEILING", syntax: "CEILING(val, sig)", desc: "Round up to multiple", example: "=CEILING(2.5, 1)", cat: "Math" },
  { name: "FLOOR", syntax: "FLOOR(val, sig)", desc: "Round down to mult", example: "=FLOOR(4.7, 1)", cat: "Math" },
  { name: "SQRT", syntax: "SQRT(value)", desc: "Square root", example: "=SQRT(16)", cat: "Math" },
  { name: "POWER", syntax: "POWER(base, exp)", desc: "Exponentiation", example: "=POWER(2, 8)", cat: "Math" },
  { name: "LOG", syntax: "LOG(val, base)", desc: "Logarithm", example: "=LOG(100, 10)", cat: "Math" },
  { name: "LN", syntax: "LN(value)", desc: "Natural log", example: "=LN(2.718)", cat: "Math" },
  { name: "EXP", syntax: "EXP(value)", desc: "e^value", example: "=EXP(1)", cat: "Math" },
  { name: "MOD", syntax: "MOD(a, b)", desc: "Remainder", example: "=MOD(10, 3)", cat: "Math" },
  { name: "INT", syntax: "INT(value)", desc: "Truncate to int", example: "=INT(3.7)", cat: "Math" },
  { name: "SIGN", syntax: "SIGN(value)", desc: "-1, 0, or 1", example: "=SIGN(-5)", cat: "Math" },
  { name: "PI", syntax: "PI()", desc: "Returns PI", example: "=PI()", cat: "Math" },
  { name: "RAND", syntax: "RAND()", desc: "Random 0-1", example: "=RAND()", cat: "Math" },
  { name: "RANDBETWEEN", syntax: "RANDBETWEEN(lo, hi)", desc: "Random integer", example: "=RANDBETWEEN(1, 100)", cat: "Math" },
  { name: "IF", syntax: "IF(cond, true, false)", desc: "Conditional", example: '=IF(A1>100, "High", "Low")', cat: "Logic" },
  { name: "IFERROR", syntax: "IFERROR(val, fallback)", desc: "Trap errors", example: '=IFERROR(A1/B1, "N/A")', cat: "Logic" },
  { name: "AND", syntax: "AND(a, b, ...)", desc: "All true?", example: "=AND(A1>0, B1>0)", cat: "Logic" },
  { name: "OR", syntax: "OR(a, b, ...)", desc: "Any true?", example: "=OR(A1>0, B1>0)", cat: "Logic" },
  { name: "NOT", syntax: "NOT(value)", desc: "Negate boolean", example: "=NOT(A1)", cat: "Logic" },
  { name: "CHOOSE", syntax: "CHOOSE(idx, v1, v2...)", desc: "Pick by index", example: '=CHOOSE(2, "A", "B", "C")', cat: "Logic" },
  { name: "ISBLANK", syntax: "ISBLANK(ref)", desc: "Is cell empty?", example: "=ISBLANK(A1)", cat: "Logic" },
  { name: "ISNUMBER", syntax: "ISNUMBER(ref)", desc: "Is numeric?", example: "=ISNUMBER(A1)", cat: "Logic" },
  { name: "ISTEXT", syntax: "ISTEXT(ref)", desc: "Is text?", example: "=ISTEXT(A1)", cat: "Logic" },
  { name: "CONCAT", syntax: "CONCAT(a, b, ...)", desc: "Join text", example: '=CONCAT(A1, " ", B1)', cat: "Text" },
  { name: "TEXTJOIN", syntax: "TEXTJOIN(d, skip, ...)", desc: "Join with delimiter", example: '=TEXTJOIN(", ", TRUE, A1:A5)', cat: "Text" },
  { name: "LEFT", syntax: "LEFT(text, n)", desc: "First N chars", example: "=LEFT(A1, 5)", cat: "Text" },
  { name: "RIGHT", syntax: "RIGHT(text, n)", desc: "Last N chars", example: "=RIGHT(A1, 3)", cat: "Text" },
  { name: "MID", syntax: "MID(text, start, len)", desc: "Extract middle", example: "=MID(A1, 2, 4)", cat: "Text" },
  { name: "LEN", syntax: "LEN(text)", desc: "Text length", example: "=LEN(A1)", cat: "Text" },
  { name: "UPPER", syntax: "UPPER(text)", desc: "To uppercase", example: "=UPPER(A1)", cat: "Text" },
  { name: "LOWER", syntax: "LOWER(text)", desc: "To lowercase", example: "=LOWER(A1)", cat: "Text" },
  { name: "PROPER", syntax: "PROPER(text)", desc: "Title Case", example: "=PROPER(A1)", cat: "Text" },
  { name: "TRIM", syntax: "TRIM(text)", desc: "Remove spaces", example: "=TRIM(A1)", cat: "Text" },
  { name: "SUBSTITUTE", syntax: "SUBSTITUTE(s, old, new)", desc: "Replace text", example: '=SUBSTITUTE(A1, "X", "Y")', cat: "Text" },
  { name: "REPLACE", syntax: "REPLACE(s, pos, n, new)", desc: "Replace by position", example: '=REPLACE(A1, 1, 3, "ABC")', cat: "Text" },
  { name: "REPT", syntax: "REPT(text, n)", desc: "Repeat text", example: '=REPT("*", 5)', cat: "Text" },
  { name: "FIND", syntax: "FIND(needle, text)", desc: "Case-sensitive find", example: '=FIND("x", A1)', cat: "Text" },
  { name: "SEARCH", syntax: "SEARCH(needle, text)", desc: "Case-insensitive find", example: '=SEARCH("hello", A1)', cat: "Text" },
  { name: "VALUE", syntax: "VALUE(text)", desc: "Text to number", example: '=VALUE("123")', cat: "Text" },
  { name: "TEXT", syntax: "TEXT(val, fmt)", desc: "Format as text", example: '=TEXT(0.15, "0%")', cat: "Text" },
  { name: "SUMIF", syntax: "SUMIF(range, crit, [sum])", desc: "Conditional sum", example: '=SUMIF(A1:A10, ">5", B1:B10)', cat: "Lookup" },
  { name: "COUNTIF", syntax: "COUNTIF(range, crit)", desc: "Conditional count", example: '=COUNTIF(A1:A10, ">0")', cat: "Lookup" },
  { name: "AVERAGEIF", syntax: "AVERAGEIF(range, crit, [avg])", desc: "Conditional average", example: '=AVERAGEIF(A1:A10, ">5")', cat: "Lookup" },
  { name: "SUMPRODUCT", syntax: "SUMPRODUCT(r1, r2)", desc: "Sum of products", example: "=SUMPRODUCT(A1:A5, B1:B5)", cat: "Lookup" },
  { name: "NOW", syntax: "NOW()", desc: "Current date/time", example: "=NOW()", cat: "Date" },
  { name: "TODAY", syntax: "TODAY()", desc: "Current date", example: "=TODAY()", cat: "Date" },
  { name: "DATE", syntax: "DATE(y, m, d)", desc: "Build date", example: "=DATE(2026, 3, 4)", cat: "Date" },
  { name: "YEAR", syntax: "YEAR(date)", desc: "Extract year", example: "=YEAR(A1)", cat: "Date" },
  { name: "MONTH", syntax: "MONTH(date)", desc: "Extract month", example: "=MONTH(A1)", cat: "Date" },
  { name: "DAY", syntax: "DAY(date)", desc: "Extract day", example: "=DAY(A1)", cat: "Date" },
  { name: "DATEDIF", syntax: "DATEDIF(d1, d2, unit)", desc: "Diff between dates", example: '=DATEDIF(A1, B1, "D")', cat: "Date" },
];

// ─── Component ───
interface SpreadsheetBlockProps {
  id?: string;
  title?: string;
  onClose?: () => void;
  initialData?: SpreadsheetState;
  expanded?: boolean;
  onToggleExpand?: () => void;
  /** Height of the block in px — controlled by parent */
  blockHeight?: number;
  onBlockHeightChange?: (h: number) => void;
  /** Called when a cell is clicked/selected — provides position for floating toolbar */
  onCellSelect?: (info: { cellKey: string; rect: DOMRect; bold: boolean; italic: boolean; align: CellAlign }) => void;
}

export const SpreadsheetBlock = forwardRef<SpreadsheetHandle, SpreadsheetBlockProps>(function SpreadsheetBlockInner(
  {
    id = "spreadsheet-1",
    title = "Line Items",
    onClose,
    initialData,
    expanded = false,
    onToggleExpand,
    blockHeight,
    onBlockHeightChange,
    onCellSelect,
  },
  ref,
) {
  const [state, setState] = useState<SpreadsheetState>(() => initialData || createInitialState());
  const [activeCell, setActiveCell] = useState<CellRef | null>(null);
  const [editingCell, setEditingCell] = useState<CellRef | null>(null);
  const [editValue, setEditValue] = useState("");
  const [selection, setSelection] = useState<{ start: CellRef; end: CellRef } | null>(null);
  const [isSelecting, setIsSelecting] = useState(false);
  const [showFormulaBar, setShowFormulaBar] = useState(true);
  const [showFuncHelper, setShowFuncHelper] = useState(false);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; row: number; col: number } | null>(null);
  const [colResizing, setColResizing] = useState<{ col: number; startX: number; startWidth: number } | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [funcFilterCat, setFuncFilterCat] = useState<string>("All");

  // Resize handle
  const [isBlockResizing, setIsBlockResizing] = useState(false);
  const resizeStartRef = useRef<{ startY: number; startH: number } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const formulaInputRef = useRef<HTMLInputElement>(null);

  // ── Compute cells ──
  const computedCells = useMemo(() => {
    const result: Record<string, CellData> = {};
    for (const [key, cell] of Object.entries(state.cells)) {
      if (cell.raw.startsWith("=")) {
        result[key] = { ...cell, computed: evaluateFormula(cell.raw, state.cells) };
      } else {
        result[key] = { ...cell, computed: cell.raw };
      }
    }
    return result;
  }, [state.cells]);

  // ── History ──
  const pushHistory = useCallback(() => {
    const entry: HistoryEntry = {
      cells: { ...state.cells },
      colCount: state.colCount,
      rowCount: state.rowCount,
      colWidths: [...state.colWidths],
    };
    setHistory((prev) => [...prev.slice(0, historyIndex + 1), entry]);
    setHistoryIndex((prev) => prev + 1);
  }, [state, historyIndex]);

  const undo = useCallback(() => {
    if (historyIndex < 0) return;
    const entry = history[historyIndex];
    setState((prev) => ({ ...prev, cells: entry.cells, colCount: entry.colCount, rowCount: entry.rowCount, colWidths: entry.colWidths }));
    setHistoryIndex((prev) => prev - 1);
  }, [history, historyIndex]);

  const redo = useCallback(() => {
    if (historyIndex >= history.length - 1) {
      return;
    }
    const entry = history[historyIndex + 1];
    if (entry) {
      setState((prev) => ({ ...prev, cells: entry.cells, colCount: entry.colCount, rowCount: entry.rowCount, colWidths: entry.colWidths }));
      setHistoryIndex((prev) => prev + 1);
    }
  }, [historyIndex, history]);

  // ── Cell ops ──
  const updateCell = useCallback((row: number, col: number, raw: string, format?: CellFormat) => {
    pushHistory();
    const key = cellKey(row, col);
    setState((prev) => ({
      ...prev,
      cells: {
        ...prev.cells,
        [key]: { ...(prev.cells[key] || { format: "text" }), raw, ...(format !== undefined ? { format } : {}) },
      },
    }));
  }, [pushHistory]);

  const commitEdit = useCallback(() => {
    if (!editingCell) return;
    updateCell(editingCell.row, editingCell.col, editValue);
    setEditingCell(null);
  }, [editingCell, editValue, updateCell]);

  const startEdit = useCallback((row: number, col: number) => {
    const key = cellKey(row, col);
    const cell = state.cells[key];
    setEditingCell({ row, col });
    setEditValue(cell?.raw || "");
    setActiveCell({ row, col });
    setTimeout(() => inputRef.current?.focus(), 0);
  }, [state.cells]);

  // ── Selection ──
  const getSelectedCells = useCallback((): CellRef[] => {
    if (!selection) return activeCell ? [activeCell] : [];
    const { start, end } = selection;
    const refs: CellRef[] = [];
    for (let r = Math.min(start.row, end.row); r <= Math.max(start.row, end.row); r++) {
      for (let c = Math.min(start.col, end.col); c <= Math.max(start.col, end.col); c++) {
        refs.push({ row: r, col: c });
      }
    }
    return refs;
  }, [selection, activeCell]);

  const isCellSelected = useCallback((row: number, col: number): boolean => {
    if (!selection) return activeCell?.row === row && activeCell?.col === col;
    const { start, end } = selection;
    return row >= Math.min(start.row, end.row) && row <= Math.max(start.row, end.row) &&
      col >= Math.min(start.col, end.col) && col <= Math.max(start.col, end.col);
  }, [selection, activeCell]);

  // ── Row/Col ops ──
  const addRow = useCallback((afterIndex?: number) => {
    pushHistory();
    const insertAt = afterIndex !== undefined ? afterIndex + 1 : state.rowCount;
    setState((prev) => {
      const newCells: Record<string, CellData> = {};
      for (const [key, cell] of Object.entries(prev.cells)) {
        const ref = parseCellRef(key);
        if (!ref) continue;
        if (ref.row >= insertAt) { newCells[cellKey(ref.row + 1, ref.col)] = cell; }
        else { newCells[key] = cell; }
      }
      return { ...prev, cells: newCells, rowCount: prev.rowCount + 1 };
    });
  }, [pushHistory, state.rowCount]);

  const deleteRow = useCallback((rowIndex: number) => {
    pushHistory();
    setState((prev) => {
      const newCells: Record<string, CellData> = {};
      for (const [key, cell] of Object.entries(prev.cells)) {
        const ref = parseCellRef(key);
        if (!ref) continue;
        if (ref.row === rowIndex) continue;
        if (ref.row > rowIndex) { newCells[cellKey(ref.row - 1, ref.col)] = cell; }
        else { newCells[key] = cell; }
      }
      return { ...prev, cells: newCells, rowCount: Math.max(1, prev.rowCount - 1) };
    });
  }, [pushHistory]);

  const addColumn = useCallback((afterIndex?: number) => {
    pushHistory();
    const insertAt = afterIndex !== undefined ? afterIndex + 1 : state.colCount;
    setState((prev) => {
      const newCells: Record<string, CellData> = {};
      for (const [key, cell] of Object.entries(prev.cells)) {
        const ref = parseCellRef(key);
        if (!ref) continue;
        if (ref.col >= insertAt) { newCells[cellKey(ref.row, ref.col + 1)] = cell; }
        else { newCells[key] = cell; }
      }
      const newWidths = [...prev.colWidths];
      newWidths.splice(insertAt, 0, 100);
      return { ...prev, cells: newCells, colCount: prev.colCount + 1, colWidths: newWidths };
    });
  }, [pushHistory, state.colCount]);

  const deleteColumn = useCallback((colIndex: number) => {
    pushHistory();
    setState((prev) => {
      const newCells: Record<string, CellData> = {};
      for (const [key, cell] of Object.entries(prev.cells)) {
        const ref = parseCellRef(key);
        if (!ref) continue;
        if (ref.col === colIndex) continue;
        if (ref.col > colIndex) { newCells[cellKey(ref.row, ref.col - 1)] = cell; }
        else { newCells[key] = cell; }
      }
      const newWidths = [...prev.colWidths];
      newWidths.splice(colIndex, 1);
      return { ...prev, cells: newCells, colCount: Math.max(1, prev.colCount - 1), colWidths: newWidths };
    });
  }, [pushHistory]);

  // ── Format ──
  const formatSelectedCells = useCallback((update: Partial<CellData>) => {
    pushHistory();
    const cells = getSelectedCells();
    setState((prev) => {
      const newCells = { ...prev.cells };
      for (const ref of cells) {
        const key = cellKey(ref.row, ref.col);
        newCells[key] = { ...(newCells[key] || { raw: "", format: "text" }), ...update };
      }
      return { ...prev, cells: newCells };
    });
  }, [pushHistory, getSelectedCells]);

  // ── Copy/Paste ──
  const handleCopy = useCallback(() => {
    const cells = getSelectedCells();
    if (cells.length === 0) return;
    const minRow = Math.min(...cells.map((c) => c.row));
    const maxRow = Math.max(...cells.map((c) => c.row));
    const minCol = Math.min(...cells.map((c) => c.col));
    const maxCol = Math.max(...cells.map((c) => c.col));
    const rows: string[] = [];
    for (let r = minRow; r <= maxRow; r++) {
      const row: string[] = [];
      for (let c = minCol; c <= maxCol; c++) {
        const key = cellKey(r, c);
        const cell = computedCells[key];
        row.push(cell ? formatCellValue(cell.raw, cell.computed, cell.format) : "");
      }
      rows.push(row.join("\t"));
    }
    try { navigator.clipboard.writeText(rows.join("\n")); } catch (_e) { /* ignore */ }
    toast.success("Copied to clipboard");
  }, [getSelectedCells, computedCells]);

  const handlePaste = useCallback(async () => {
    if (!activeCell) return;
    try {
      const text = await navigator.clipboard.readText();
      if (!text) return;
      pushHistory();
      const rows = text.split("\n").map((r) => r.split("\t"));
      setState((prev) => {
        const newCells = { ...prev.cells };
        rows.forEach((row, ri) => {
          row.forEach((val, ci) => {
            const key = cellKey(activeCell.row + ri, activeCell.col + ci);
            newCells[key] = { ...(newCells[key] || { format: "text" }), raw: val.trim() };
          });
        });
        const newRowCount = Math.max(prev.rowCount, activeCell.row + rows.length);
        const newColCount = Math.max(prev.colCount, activeCell.col + Math.max(...rows.map((r) => r.length)));
        return { ...prev, cells: newCells, rowCount: newRowCount, colCount: newColCount };
      });
      toast.success("Pasted");
    } catch (_e) {
      toast.error("Paste failed — allow clipboard access");
    }
  }, [activeCell, pushHistory]);

  // ── Export ──
  const exportAs = useCallback((format: "csv" | "tsv" | "json" | "xlsx-csv") => {
    const separator = format === "tsv" ? "\t" : ",";
    if (format === "json") {
      const data: Record<string, string>[] = [];
      const headerRow: string[] = [];
      for (let c = 0; c < state.colCount; c++) {
        const key = cellKey(0, c);
        headerRow.push(computedCells[key]?.computed || computedCells[key]?.raw || colLabel(c));
      }
      for (let r = 1; r < state.rowCount; r++) {
        const rowObj: Record<string, string> = {};
        let hasData = false;
        for (let c = 0; c < state.colCount; c++) {
          const key = cellKey(r, c);
          const cell = computedCells[key];
          const val = cell ? formatCellValue(cell.raw, cell.computed, cell.format) : "";
          if (val) hasData = true;
          rowObj[headerRow[c]] = val;
        }
        if (hasData) data.push(rowObj);
      }
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      downloadBlob(blob, `${title}.json`);
      toast.success("Exported as JSON");
      return;
    }
    const rows: string[] = [];
    for (let r = 0; r < state.rowCount; r++) {
      const row: string[] = [];
      let hasData = false;
      for (let c = 0; c < state.colCount; c++) {
        const key = cellKey(r, c);
        const cell = computedCells[key];
        const val = cell ? formatCellValue(cell.raw, cell.computed, cell.format) : "";
        if (val) hasData = true;
        if (format === "csv" && val.includes(",")) {
          row.push(`"${val.replace(/"/g, '""')}"`);
        } else {
          row.push(val);
        }
      }
      if (hasData || r === 0) rows.push(row.join(separator));
    }
    const ext = format === "tsv" ? "tsv" : "csv";
    const mime = format === "tsv" ? "text/tab-separated-values" : "text/csv";
    const blob = new Blob([rows.join("\n")], { type: mime });
    downloadBlob(blob, `${title}.${ext}`);
    toast.success(`Exported as ${format.toUpperCase()}`);
  }, [state, computedCells, title]);

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ── Import ──
  const handleImport = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".csv,.tsv,.txt,.json";
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const text = await file.text();
      pushHistory();

      if (file.name.endsWith(".json")) {
        try {
          const data = JSON.parse(text);
          if (Array.isArray(data) && data.length > 0) {
            const headers = Object.keys(data[0]);
            const newCells: Record<string, CellData> = {};
            headers.forEach((h, c) => {
              newCells[cellKey(0, c)] = { raw: h, format: "text", bold: true, bg: "#f1f5f9" };
            });
            data.forEach((row: Record<string, string>, r: number) => {
              headers.forEach((h, c) => {
                const val = String(row[h] ?? "");
                newCells[cellKey(r + 1, c)] = { raw: val, format: isNaN(parseFloat(val)) ? "text" : "number" };
              });
            });
            setState((prev) => ({
              ...prev,
              cells: newCells,
              rowCount: Math.max(12, data.length + 2),
              colCount: Math.max(8, headers.length),
              colWidths: headers.map(() => 120),
            }));
            toast.success(`Imported ${data.length} rows from JSON`);
          }
        } catch (_e) {
          toast.error("Invalid JSON file");
        }
        return;
      }

      const separator = file.name.endsWith(".tsv") ? "\t" : ",";
      const parsedRows = text.split("\n").map((line) => {
        const cells: string[] = [];
        let current = "";
        let inQuotes = false;
        for (const ch of line) {
          if (ch === '"') { inQuotes = !inQuotes; continue; }
          if (ch === separator && !inQuotes) { cells.push(current.trim()); current = ""; continue; }
          current += ch;
        }
        cells.push(current.trim());
        return cells;
      }).filter((r) => r.some((c) => c));

      const newCells: Record<string, CellData> = {};
      parsedRows.forEach((row, r) => {
        row.forEach((val, c) => {
          const isHeader = r === 0;
          newCells[cellKey(r, c)] = {
            raw: val,
            format: isHeader ? "text" : (isNaN(parseFloat(val)) ? "text" : "number"),
            bold: isHeader,
            bg: isHeader ? "#f1f5f9" : undefined,
          };
        });
      });

      setState((prev) => ({
        ...prev,
        cells: newCells,
        rowCount: Math.max(12, parsedRows.length + 3),
        colCount: Math.max(8, Math.max(...parsedRows.map((r) => r.length))),
        colWidths: Array.from({ length: Math.max(...parsedRows.map((r) => r.length)) }, () => 120),
      }));
      toast.success(`Imported ${parsedRows.length} rows from ${file.name}`);
    };
    input.click();
  }, [pushHistory]);

  // ── Sort ──
  const sortColumn = useCallback((col: number, asc: boolean) => {
    pushHistory();
    setState((prev) => {
      const dataRows: { rowIdx: number; sortVal: string }[] = [];
      for (let r = 1; r < prev.rowCount; r++) {
        const key = cellKey(r, col);
        const cell = computedCells[key];
        dataRows.push({ rowIdx: r, sortVal: cell?.computed || cell?.raw || "" });
      }
      dataRows.sort((a, b) => {
        const na = parseFloat(a.sortVal);
        const nb = parseFloat(b.sortVal);
        if (!isNaN(na) && !isNaN(nb)) return asc ? na - nb : nb - na;
        return asc ? a.sortVal.localeCompare(b.sortVal) : b.sortVal.localeCompare(a.sortVal);
      });
      const newCells: Record<string, CellData> = {};
      for (let c = 0; c < prev.colCount; c++) {
        const key = cellKey(0, c);
        if (prev.cells[key]) newCells[key] = prev.cells[key];
      }
      dataRows.forEach((dr, newRowIdx) => {
        for (let c = 0; c < prev.colCount; c++) {
          const oldKey = cellKey(dr.rowIdx, c);
          const newKey = cellKey(newRowIdx + 1, c);
          if (prev.cells[oldKey]) newCells[newKey] = prev.cells[oldKey];
        }
      });
      return { ...prev, cells: newCells };
    });
    toast.success(`Sorted ${asc ? "ascending" : "descending"}`);
  }, [pushHistory, computedCells]);

  // ── Search ──
  const matchesSearch = useCallback((row: number, col: number): boolean => {
    if (!searchQuery) return false;
    const key = cellKey(row, col);
    const cell = computedCells[key];
    if (!cell) return false;
    const display = formatCellValue(cell.raw, cell.computed, cell.format);
    return display.toLowerCase().includes(searchQuery.toLowerCase());
  }, [searchQuery, computedCells]);

  // ── Active cell info ──
  const activeCellKey = activeCell ? cellKey(activeCell.row, activeCell.col) : "";
  const activeCellData = activeCellKey ? (computedCells[activeCellKey] || state.cells[activeCellKey]) : null;
  const activeCellRaw = activeCellData?.raw || "";
  const activeCellDisplay = activeCellData ? formatCellValue(activeCellData.raw, activeCellData.computed, activeCellData.format) : "";

  // ── Keyboard ──
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (editingCell) {
      if (e.key === "Enter") { e.preventDefault(); commitEdit(); setActiveCell((prev) => prev ? { row: Math.min(prev.row + 1, state.rowCount - 1), col: prev.col } : null); }
      else if (e.key === "Tab") { e.preventDefault(); commitEdit(); setActiveCell((prev) => prev ? { row: prev.row, col: Math.min(prev.col + 1, state.colCount - 1) } : null); }
      else if (e.key === "Escape") { setEditingCell(null); }
      return;
    }
    if (!activeCell) return;

    if (e.key === "Enter") { e.preventDefault(); startEdit(activeCell.row, activeCell.col); return; }
    if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      const cells = getSelectedCells();
      pushHistory();
      setState((prev) => {
        const newCells = { ...prev.cells };
        for (const ref of cells) {
          const key = cellKey(ref.row, ref.col);
          if (newCells[key]) newCells[key] = { ...newCells[key], raw: "" };
        }
        return { ...prev, cells: newCells };
      });
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.key === "c") { handleCopy(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key === "v") { handlePaste(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key === "z") { e.preventDefault(); undo(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key === "y") { e.preventDefault(); redo(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key === "b") { e.preventDefault(); formatSelectedCells({ bold: !(state.cells[cellKey(activeCell.row, activeCell.col)]?.bold) }); return; }
    if ((e.ctrlKey || e.metaKey) && e.key === "i") { e.preventDefault(); formatSelectedCells({ italic: !(state.cells[cellKey(activeCell.row, activeCell.col)]?.italic) }); return; }

    const shiftSelect = e.shiftKey;
    let newRow = activeCell.row;
    let newCol = activeCell.col;

    switch (e.key) {
      case "ArrowUp": newRow = Math.max(0, activeCell.row - 1); break;
      case "ArrowDown": newRow = Math.min(state.rowCount - 1, activeCell.row + 1); break;
      case "ArrowLeft": newCol = Math.max(0, activeCell.col - 1); break;
      case "ArrowRight": newCol = Math.min(state.colCount - 1, activeCell.col + 1); break;
      case "Tab":
        e.preventDefault();
        newCol = e.shiftKey ? Math.max(0, activeCell.col - 1) : Math.min(state.colCount - 1, activeCell.col + 1);
        break;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
          startEdit(activeCell.row, activeCell.col);
          setEditValue(e.key);
          return;
        }
        return;
    }

    e.preventDefault();
    const newRef = { row: newRow, col: newCol };
    setActiveCell(newRef);
    if (shiftSelect) {
      setSelection((prev) => ({ start: prev?.start || activeCell, end: newRef }));
    } else {
      setSelection(null);
    }
  }, [editingCell, activeCell, state, commitEdit, startEdit, handleCopy, handlePaste, undo, redo, pushHistory, formatSelectedCells, getSelectedCells]);

  // ── Global mouseup for selection ──
  useEffect(() => {
    if (!isSelecting) return;
    const handler = () => setIsSelecting(false);
    document.addEventListener("mouseup", handler);
    return () => document.removeEventListener("mouseup", handler);
  }, [isSelecting]);

  // ── Column resize ──
  useEffect(() => {
    if (!colResizing) return;
    const handleMouseMove = (e: MouseEvent) => {
      const diff = e.clientX - colResizing.startX;
      setState((prev) => {
        const newWidths = [...prev.colWidths];
        newWidths[colResizing.col] = Math.max(40, colResizing.startWidth + diff);
        return { ...prev, colWidths: newWidths };
      });
    };
    const handleMouseUp = () => setColResizing(null);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [colResizing]);

  // ── Block resize handle ──
  useEffect(() => {
    if (!isBlockResizing) return;
    const handleMouseMove = (e: MouseEvent) => {
      if (!resizeStartRef.current) return;
      const diff = e.clientY - resizeStartRef.current.startY;
      const newH = Math.max(200, resizeStartRef.current.startH + diff);
      onBlockHeightChange?.(newH);
    };
    const handleMouseUp = () => {
      setIsBlockResizing(false);
      resizeStartRef.current = null;
    };
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isBlockResizing, onBlockHeightChange]);

  // Close context menu
  useEffect(() => {
    if (!contextMenu) return;
    const handler = () => setContextMenu(null);
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [contextMenu]);

  // ── Auto-fit: add rows/cols based on container size ──
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      const ROW_H = 28;
      const COL_W = 100;
      const visibleRows = Math.ceil(height / ROW_H) + 2;
      const totalTableW = state.colWidths.reduce((a, b) => a + b, 0) + 40;
      const neededExtraCols = Math.max(0, Math.ceil((width - totalTableW) / COL_W));

      setState((prev) => {
        let changed = false;
        let newRowCount = prev.rowCount;
        let newColCount = prev.colCount;
        let newWidths = prev.colWidths;

        if (visibleRows > prev.rowCount) {
          newRowCount = visibleRows;
          changed = true;
        }
        if (neededExtraCols > 0) {
          newColCount = prev.colCount + neededExtraCols;
          newWidths = [...prev.colWidths, ...Array(neededExtraCols).fill(COL_W)];
          changed = true;
        }
        return changed ? { ...prev, rowCount: newRowCount, colCount: newColCount, colWidths: newWidths } : prev;
      });
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [state.colWidths]);

  // ── Expose imperative handle ──
  useImperativeHandle(ref, () => ({
    undo,
    redo,
    toggleBold: () => formatSelectedCells({ bold: !activeCellData?.bold }),
    toggleItalic: () => formatSelectedCells({ italic: !activeCellData?.italic }),
    setAlign: (a: CellAlign) => formatSelectedCells({ align: a }),
    setFormat: (f: CellFormat) => formatSelectedCells({ format: f }),
    addRow: () => addRow(activeCell?.row),
    addColumn: () => addColumn(activeCell?.col),
    deleteSelectedRow: () => { if (activeCell) deleteRow(activeCell.row); },
    deleteSelectedCol: () => { if (activeCell) deleteColumn(activeCell.col); },
    handleCopy,
    handlePaste,
    importData: handleImport,
    exportAs,
    toggleSearch: () => { setSearchOpen((p) => !p); if (searchOpen) setSearchQuery(""); },
    toggleFuncHelper: () => setShowFuncHelper((p) => !p),
    getActiveFormat: () => activeCellData?.format || null,
    getActiveBold: () => !!activeCellData?.bold,
    getActiveItalic: () => !!activeCellData?.italic,
    getActiveAlign: () => activeCellData?.align || null,
    setFrozenRows: (n: number) => setState((prev) => ({ ...prev, frozenRows: Math.max(0, Math.min(n, prev.rowCount)) })),
    setFrozenCols: (n: number) => setState((prev) => ({ ...prev, frozenCols: Math.max(0, Math.min(n, prev.colCount)) })),
    getFrozenRows: () => state.frozenRows,
    getFrozenCols: () => state.frozenCols,
    hasSelection: () => !!(selection && (selection.start.row !== selection.end.row || selection.start.col !== selection.end.col)),
    getSelectedChartData: () => {
      const sel = selection || (activeCell ? { start: activeCell, end: activeCell } : null);
      if (!sel) return null;
      const r1 = Math.min(sel.start.row, sel.end.row);
      const r2 = Math.max(sel.start.row, sel.end.row);
      const c1 = Math.min(sel.start.col, sel.end.col);
      const c2 = Math.max(sel.start.col, sel.end.col);
      if (r2 - r1 < 1 || c2 - c1 < 0) return null; // need at least 2 rows (header + data)
      // First row = labels, first column = category labels, remaining columns = series
      const labels: string[] = [];
      for (let r = r1 + 1; r <= r2; r++) {
        const key = cellKey(r, c1);
        const cell = computedCells[key];
        labels.push(cell ? (cell.computed || cell.raw || `Row ${r + 1}`) : `Row ${r + 1}`);
      }
      const series: { name: string; values: number[] }[] = [];
      for (let c = c1 + 1; c <= c2; c++) {
        const headerKey = cellKey(r1, c);
        const headerCell = computedCells[headerKey];
        const name = headerCell ? (headerCell.computed || headerCell.raw || colLabel(c)) : colLabel(c);
        const values: number[] = [];
        for (let r = r1 + 1; r <= r2; r++) {
          const key = cellKey(r, c);
          const cell = computedCells[key];
          const num = parseFloat(cell?.computed || cell?.raw || "0");
          values.push(isNaN(num) ? 0 : num);
        }
        series.push({ name, values });
      }
      if (series.length === 0 && c1 === c2) {
        // Single column selected — use labels as categories, try to parse numbers from column
        const values: number[] = [];
        for (let r = r1 + 1; r <= r2; r++) {
          const key = cellKey(r, c1);
          const cell = computedCells[key];
          const num = parseFloat(cell?.computed || cell?.raw || "0");
          values.push(isNaN(num) ? 0 : num);
        }
        const headerKey = cellKey(r1, c1);
        const headerCell = computedCells[headerKey];
        series.push({ name: headerCell?.computed || headerCell?.raw || "Values", values });
        return { labels: labels.map((_, i) => `Item ${i + 1}`), series };
      }
      return { labels, series };
    },
  }), [undo, redo, formatSelectedCells, activeCellData, activeCell, addRow, addColumn, deleteRow, deleteColumn, handleCopy, handlePaste, handleImport, exportAs, searchOpen, state.frozenRows, state.frozenCols, selection, computedCells]);

  const filteredFuncs = funcFilterCat === "All" ? FUNCTIONS : FUNCTIONS.filter((f) => f.cat === funcFilterCat);
  const funcCategories = ["All", ...Array.from(new Set(FUNCTIONS.map((f) => f.cat)))];

  const effectiveHeight = expanded ? undefined : blockHeight || 420;

  return (
    <div
      ref={containerRef}
      className={`bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col ${expanded ? "fixed inset-4 z-50 shadow-2xl" : ""}`}
      style={expanded ? undefined : { height: effectiveHeight }}
    >
      {/* ── Search bar ── */}
      {searchOpen && (
        <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 border-b border-amber-200 shrink-0">
          <Search className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search cells..."
            className="flex-1 bg-transparent text-[12px] outline-none"
            autoFocus
          />
          <button onClick={() => { setSearchOpen(false); setSearchQuery(""); }} className="p-1 hover:bg-amber-100 rounded"><X className="w-3 h-3 text-amber-500" /></button>
        </div>
      )}

      {/* ── Formula Bar ── */}
      {showFormulaBar && (
        <div className="flex items-center gap-2 px-3 py-1 border-b border-gray-200 bg-white shrink-0">
          <div className="flex items-center gap-1 bg-gray-100 rounded px-2 py-0.5 min-w-[60px] justify-center">
            <span className="text-[11px] text-gray-600" style={{ fontWeight: 600 }}>
              {activeCell ? cellKey(activeCell.row, activeCell.col) : "—"}
            </span>
          </div>
          <div className="w-px h-5 bg-gray-200" />
          <div className="flex items-center gap-1 text-[10px] text-gray-400 shrink-0">
            <Sigma className="w-3 h-3" />
            <span>fx</span>
          </div>
          <input
            ref={formulaInputRef}
            value={editingCell ? editValue : activeCellRaw}
            onChange={(e) => {
              if (editingCell) {
                setEditValue(e.target.value);
              } else if (activeCell) {
                startEdit(activeCell.row, activeCell.col);
                setEditValue(e.target.value);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") { e.preventDefault(); commitEdit(); }
              else if (e.key === "Escape") { setEditingCell(null); }
            }}
            placeholder="Enter value or formula (e.g., =SUM(A1:A5))"
            className="flex-1 text-[12px] bg-transparent outline-none text-gray-800"
          />
          {editingCell && (
            <div className="flex items-center gap-1 shrink-0">
              <button onClick={() => setEditingCell(null)} className="p-1 hover:bg-red-50 rounded"><X className="w-3 h-3 text-red-500" /></button>
              <button onClick={commitEdit} className="p-1 hover:bg-green-50 rounded text-[10px] text-green-600" style={{ fontWeight: 600 }}>✓</button>
            </div>
          )}
        </div>
      )}

      {/* ── Function Reference Panel ── */}
      {showFuncHelper && (
        <div className="border-b border-gray-200 bg-gradient-to-r from-indigo-50/50 to-violet-50/50 max-h-[200px] overflow-y-auto shrink-0">
          <div className="px-3 py-2">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                <span className="text-[11px] text-gray-700" style={{ fontWeight: 600 }}>Function Reference</span>
                <span className="text-[9px] text-indigo-400 bg-white px-1.5 py-0.5 rounded border border-indigo-200">{FUNCTIONS.length} available</span>
              </div>
              <button onClick={() => setShowFuncHelper(false)} className="p-1 hover:bg-white rounded"><X className="w-3 h-3 text-gray-400" /></button>
            </div>
            {/* Category tabs */}
            <div className="flex items-center gap-1 mb-2 flex-wrap">
              {funcCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFuncFilterCat(cat)}
                  className={`px-2 py-0.5 rounded text-[9px] transition-colors ${funcFilterCat === cat ? "bg-indigo-100 text-indigo-700 border border-indigo-200" : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50"}`}
                  style={{ fontWeight: funcFilterCat === cat ? 600 : 400 }}
                >{cat}</button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-1.5">
              {filteredFuncs.map((fn) => (
                <button
                  key={fn.name}
                  onClick={() => {
                    if (activeCell) {
                      startEdit(activeCell.row, activeCell.col);
                      setEditValue(`=${fn.name}(`);
                      setTimeout(() => inputRef.current?.focus(), 0);
                    }
                    setShowFuncHelper(false);
                  }}
                  className="flex flex-col gap-0.5 px-2 py-1.5 bg-white rounded-lg border border-gray-100 hover:border-indigo-300 hover:shadow-sm transition-all text-left"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-indigo-600" style={{ fontWeight: 600 }}>{fn.name}</span>
                    <span className="text-[8px] text-gray-400 px-1 py-0 bg-gray-50 rounded">{fn.cat}</span>
                  </div>
                  <span className="text-[9px] text-gray-500 leading-tight">{fn.desc}</span>
                  <code className="text-[8px] text-gray-400 font-mono">{fn.example}</code>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Grid ── */}
      <div
        ref={tableRef}
        className="flex-1 overflow-auto relative min-h-0"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        {/* Freeze pane indicator */}
        {(state.frozenRows > 0 || state.frozenCols > 0) && (
          <div className="absolute top-0 left-0 right-0 z-[6] pointer-events-none">
            {state.frozenRows > 0 && (
              <div className="absolute left-0 right-0 border-b-2 border-indigo-400/50" style={{ top: (state.frozenRows + 1) * 28 }} />
            )}
            {state.frozenCols > 0 && (
              <div className="absolute top-0 bottom-0 border-r-2 border-indigo-400/50" style={{ left: 40 + state.colWidths.slice(0, state.frozenCols).reduce((a, b) => a + (b || 100), 0) }} />
            )}
          </div>
        )}
        <table className="border-collapse text-[11px] w-max min-w-full">
          <thead className="sticky top-0 z-10">
            <tr className="bg-gray-100">
              <th className="w-10 min-w-[40px] h-7 border-b border-r border-gray-300 bg-gray-200 sticky left-0 z-20" />
              {Array.from({ length: state.colCount }, (_, c) => {
                const isFrozenCol = c < state.frozenCols;
                const frozenColLeft = isFrozenCol ? 40 + state.colWidths.slice(0, c).reduce((a, b) => a + (b || 100), 0) : undefined;
                return (
                  <th
                    key={c}
                    className={`h-7 border-b border-r border-gray-300 bg-gray-100 text-[10px] text-gray-500 relative select-none group ${isFrozenCol ? "sticky z-20" : ""}`}
                    style={{ width: state.colWidths[c] || 100, minWidth: 40, fontWeight: 600, ...(isFrozenCol ? { left: frozenColLeft, zIndex: 20 } : {}) }}
                  >
                    <div className="flex items-center justify-center gap-1">
                      <span>{colLabel(c)}</span>
                      <div className="hidden group-hover:flex items-center gap-0.5">
                        <button onClick={() => sortColumn(c, true)} className="p-0.5 hover:bg-gray-200 rounded" title="Sort ascending">
                          <SortAsc className="w-2.5 h-2.5 text-gray-400" />
                        </button>
                        <button onClick={() => sortColumn(c, false)} className="p-0.5 hover:bg-gray-200 rounded" title="Sort descending">
                          <SortDesc className="w-2.5 h-2.5 text-gray-400" />
                        </button>
                      </div>
                    </div>
                    <div
                      className="absolute right-0 top-0 h-full w-1.5 cursor-col-resize hover:bg-indigo-400 transition-colors"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setColResizing({ col: c, startX: e.clientX, startWidth: state.colWidths[c] || 100 });
                      }}
                    />
                  </th>
                );
              })}
              <th className="w-8 h-7 border-b border-gray-300 bg-gray-100">
                <button onClick={() => addColumn()} className="w-full h-full flex items-center justify-center hover:bg-gray-200 transition-colors" title="Add column">
                  <Plus className="w-3 h-3 text-gray-400" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: state.rowCount }, (_, r) => {
              const isFrozenRow = r < state.frozenRows;
              const frozenRowTop = isFrozenRow ? (r + 1) * 28 : undefined; // +1 for header row
              return (
              <tr key={r} className={`group/row ${isFrozenRow ? "sticky z-[8]" : ""}`} style={isFrozenRow ? { top: frozenRowTop, position: "sticky" } : undefined}>
                <td
                  className={`w-10 min-w-[40px] h-7 text-center text-[10px] text-gray-400 border-b border-r border-gray-200 sticky left-0 select-none ${isFrozenRow ? "bg-indigo-50/60 z-20" : "bg-gray-50 z-10"}`}
                  style={{ fontWeight: 500 }}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    setContextMenu({ x: e.clientX, y: e.clientY, row: r, col: -1 });
                  }}
                >
                  <div className="flex items-center justify-center"><span>{r + 1}</span></div>
                </td>
                {Array.from({ length: state.colCount }, (_, c) => {
                  const key = cellKey(r, c);
                  const cell = computedCells[key] || state.cells[key];
                  const isActive = activeCell?.row === r && activeCell?.col === c;
                  const isEditing = editingCell?.row === r && editingCell?.col === c;
                  const selected = isCellSelected(r, c);
                  const isSearchMatch = matchesSearch(r, c);
                  const displayValue = cell ? formatCellValue(cell.raw, cell.computed, cell.format) : "";
                  const isError = displayValue.startsWith("#");
                  const isFrozenCol = c < state.frozenCols;
                  const frozenColLeft = isFrozenCol ? 40 + state.colWidths.slice(0, c).reduce((a, b) => a + (b || 100), 0) : undefined;

                  return (
                    <td
                      key={c}
                      className={`h-7 border-b border-r border-gray-200 px-1.5 relative transition-colors ${
                        isActive ? "outline outline-2 outline-indigo-500 z-[5]" :
                        selected ? "bg-indigo-50" :
                        isSearchMatch ? "bg-amber-100" : ""
                      } ${isFrozenCol ? "sticky" : ""} ${isFrozenCol && isFrozenRow ? "z-[15]" : isFrozenCol ? "z-[9]" : ""}`}
                      style={{
                        width: state.colWidths[c] || 100,
                        minWidth: 40,
                        backgroundColor: (isFrozenRow || isFrozenCol) ? (cell?.bg || (isFrozenRow && isFrozenCol ? "#eef2ff" : "#f8fafc")) : (cell?.bg || undefined),
                        textAlign: cell?.align || "left",
                        ...(isFrozenCol ? { left: frozenColLeft, position: "sticky" } : {}),
                        fontWeight: cell?.bold ? 600 : 400,
                        fontStyle: cell?.italic ? "italic" : "normal",
                        color: isError ? "#dc2626" : cell?.textColor || undefined,
                      }}
                      onClick={(e) => {
                        setActiveCell({ row: r, col: c });
                        if (!e.shiftKey) setSelection(null);
                        else if (activeCell) setSelection({ start: activeCell, end: { row: r, col: c } });
                        if (onCellSelect) {
                          e.stopPropagation();
                          const td = e.currentTarget as HTMLElement;
                          const rect = td.getBoundingClientRect();
                          const cellData = state.cells[cellKey(r, c)];
                          onCellSelect({ cellKey: cellKey(r, c), rect, bold: !!cellData?.bold, italic: !!cellData?.italic, align: cellData?.align || "left" });
                        }
                      }}
                      onDoubleClick={() => startEdit(r, c)}
                      onMouseDown={(e) => {
                        if (e.button !== 0) return;
                        setIsSelecting(true);
                        setSelection({ start: { row: r, col: c }, end: { row: r, col: c } });
                        setActiveCell({ row: r, col: c });
                      }}
                      onMouseEnter={() => {
                        if (isSelecting) setSelection((prev) => prev ? { ...prev, end: { row: r, col: c } } : null);
                      }}
                      onMouseUp={() => setIsSelecting(false)}
                      onContextMenu={(e) => {
                        e.preventDefault();
                        setActiveCell({ row: r, col: c });
                        setContextMenu({ x: e.clientX, y: e.clientY, row: r, col: c });
                      }}
                    >
                      {isEditing ? (
                        <input
                          ref={inputRef}
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onBlur={commitEdit}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") { e.preventDefault(); commitEdit(); setActiveCell({ row: r + 1, col: c }); }
                            else if (e.key === "Tab") { e.preventDefault(); commitEdit(); setActiveCell({ row: r, col: c + 1 }); }
                            else if (e.key === "Escape") setEditingCell(null);
                          }}
                          className="w-full h-full bg-white outline-none text-[11px] -mx-1.5 px-1.5 absolute inset-0 z-10 border-2 border-indigo-500"
                          style={{ fontWeight: cell?.bold ? 600 : 400, fontStyle: cell?.italic ? "italic" : "normal" }}
                          autoFocus
                        />
                      ) : (
                        <span className="block truncate text-[11px] leading-[28px]">{displayValue}</span>
                      )}
                    </td>
                  );
                })}
                <td className="w-8 h-7 border-b border-gray-200" />
              </tr>
              );
            })}
            <tr>
              <td className="h-7 bg-gray-50 border-r border-gray-200 sticky left-0 z-10" colSpan={1}>
                <button onClick={() => addRow()} className="w-full h-full flex items-center justify-center hover:bg-gray-100 transition-colors" title="Add row">
                  <Plus className="w-3 h-3 text-gray-400" />
                </button>
              </td>
              <td colSpan={state.colCount + 1} className="h-7 bg-gray-50/50">
                <button onClick={() => addRow()} className="w-full h-full text-[10px] text-gray-400 hover:text-gray-600 text-left px-2 transition-colors">
                  Click to add row or press Tab from last cell
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ── Context Menu ── */}
      {contextMenu && (
        <div
          className="fixed bg-white rounded-xl shadow-2xl border border-gray-200 py-1.5 z-50 w-52"
          style={{ left: contextMenu.x, top: contextMenu.y }}
        >
          <div className="px-3 py-1">
            <span className="text-[9px] text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>
              {contextMenu.col >= 0 ? `Cell ${cellKey(contextMenu.row, contextMenu.col)}` : `Row ${contextMenu.row + 1}`}
            </span>
          </div>
          {contextMenu.col >= 0 && (
            <div>
              <button onClick={() => { startEdit(contextMenu.row, contextMenu.col); setContextMenu(null); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50">
                <Type className="w-3 h-3 text-gray-400" /> Edit cell
              </button>
              <button onClick={() => { handleCopy(); setContextMenu(null); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50">
                <Copy className="w-3 h-3 text-gray-400" /> Copy
              </button>
              <button onClick={() => { handlePaste(); setContextMenu(null); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50">
                <ClipboardPaste className="w-3 h-3 text-gray-400" /> Paste
              </button>
              <div className="my-1 border-t border-gray-100" />
            </div>
          )}
          <button onClick={() => { addRow(contextMenu.row); setContextMenu(null); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50">
            <ArrowDown className="w-3 h-3 text-gray-400" /> Insert row below
          </button>
          <button onClick={() => { addRow(contextMenu.row - 1); setContextMenu(null); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50">
            <ArrowUp className="w-3 h-3 text-gray-400" /> Insert row above
          </button>
          {contextMenu.col >= 0 && (
            <div>
              <button onClick={() => { addColumn(contextMenu.col); setContextMenu(null); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50">
                <ChevronRight className="w-3 h-3 text-gray-400" /> Insert column right
              </button>
              <button onClick={() => { addColumn(contextMenu.col - 1); setContextMenu(null); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50">
                <ChevronRight className="w-3 h-3 text-gray-400 rotate-180" /> Insert column left
              </button>
            </div>
          )}
          <div className="my-1 border-t border-gray-100" />
          {contextMenu.col >= 0 && (
            <div>
              <button onClick={() => { sortColumn(contextMenu.col, true); setContextMenu(null); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50">
                <SortAsc className="w-3 h-3 text-gray-400" /> Sort A → Z
              </button>
              <button onClick={() => { sortColumn(contextMenu.col, false); setContextMenu(null); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-700 hover:bg-gray-50">
                <SortDesc className="w-3 h-3 text-gray-400" /> Sort Z → A
              </button>
              <div className="my-1 border-t border-gray-100" />
            </div>
          )}
          {/* Format submenu */}
          {contextMenu.col >= 0 && (
            <div>
              <div className="px-3 py-1">
                <span className="text-[9px] text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>Format</span>
              </div>
              <div className="flex items-center gap-0.5 px-2 pb-1">
                {([
                  { f: "text" as const, icon: Type, label: "Abc" },
                  { f: "number" as const, icon: Hash, label: "123" },
                  { f: "currency" as const, icon: DollarSign, label: "₹" },
                  { f: "percentage" as const, icon: Percent, label: "%" },
                ]).map((fmt) => (
                  <button
                    key={fmt.f}
                    onClick={() => { formatSelectedCells({ format: fmt.f }); setContextMenu(null); }}
                    className={`p-1.5 rounded text-[10px] transition-colors ${activeCellData?.format === fmt.f ? "bg-indigo-100 text-indigo-600" : "hover:bg-gray-100 text-gray-600"}`}
                    title={fmt.f}
                  >
                    <fmt.icon className="w-3 h-3" />
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-0.5 px-2 pb-1">
                <button onClick={() => { formatSelectedCells({ bold: !activeCellData?.bold }); setContextMenu(null); }} className={`p-1.5 rounded ${activeCellData?.bold ? "bg-indigo-100 text-indigo-600" : "hover:bg-gray-100 text-gray-500"}`}><Bold className="w-3 h-3" /></button>
                <button onClick={() => { formatSelectedCells({ italic: !activeCellData?.italic }); setContextMenu(null); }} className={`p-1.5 rounded ${activeCellData?.italic ? "bg-indigo-100 text-indigo-600" : "hover:bg-gray-100 text-gray-500"}`}><Italic className="w-3 h-3" /></button>
                <div className="w-px h-4 bg-gray-200 mx-0.5" />
                <button onClick={() => { formatSelectedCells({ align: "left" }); setContextMenu(null); }} className="p-1.5 rounded hover:bg-gray-100 text-gray-500"><AlignLeft className="w-3 h-3" /></button>
                <button onClick={() => { formatSelectedCells({ align: "center" }); setContextMenu(null); }} className="p-1.5 rounded hover:bg-gray-100 text-gray-500"><AlignCenter className="w-3 h-3" /></button>
                <button onClick={() => { formatSelectedCells({ align: "right" }); setContextMenu(null); }} className="p-1.5 rounded hover:bg-gray-100 text-gray-500"><AlignRight className="w-3 h-3" /></button>
              </div>
              <div className="my-1 border-t border-gray-100" />
            </div>
          )}
          <button onClick={() => { deleteRow(contextMenu.row); setContextMenu(null); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-red-600 hover:bg-red-50">
            <Trash2 className="w-3 h-3" /> Delete row
          </button>
          {contextMenu.col >= 0 && (
            <button onClick={() => { deleteColumn(contextMenu.col); setContextMenu(null); }} className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-red-600 hover:bg-red-50">
              <Trash2 className="w-3 h-3" /> Delete column
            </button>
          )}
        </div>
      )}

      {/* ── Status Bar ── */}
      <div className="flex items-center justify-between px-3 py-1 bg-gray-50 border-t border-gray-200 text-[10px] text-gray-400 shrink-0">
        <div className="flex items-center gap-3">
          <span>{state.rowCount}×{state.colCount}</span>
          {activeCell && <span className="text-gray-500">{cellKey(activeCell.row, activeCell.col)}: {activeCellDisplay || "empty"}</span>}
          {selection && (
            <span className="text-indigo-500">
              {Math.abs((selection.end.row - selection.start.row) + 1)}×{Math.abs((selection.end.col - selection.start.col) + 1)} selected
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {(() => {
            const cells = getSelectedCells();
            if (cells.length <= 1) return null;
            const values = cells
              .map((ref) => {
                const key = cellKey(ref.row, ref.col);
                const cell = computedCells[key];
                return cell ? parseFloat(cell.computed || cell.raw) : NaN;
              })
              .filter((v) => !isNaN(v));
            if (values.length === 0) return null;
            const sum = values.reduce((a, b) => a + b, 0);
            const avg = sum / values.length;
            return [
              <span key="sum">Sum: <strong className="text-gray-600">₹{sum.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</strong></span>,
              <span key="avg">Avg: <strong className="text-gray-600">₹{avg.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</strong></span>,
              <span key="count">Count: <strong className="text-gray-600">{values.length}</strong></span>,
            ];
          })()}
          {(state.frozenRows > 0 || state.frozenCols > 0) && (
            <span className="text-indigo-400 hidden sm:inline">
              Frozen: {state.frozenRows > 0 ? `${state.frozenRows}R` : ""}{state.frozenRows > 0 && state.frozenCols > 0 ? " " : ""}{state.frozenCols > 0 ? `${state.frozenCols}C` : ""}
            </span>
          )}
          <span className="text-[9px] hidden sm:inline">{FUNCTIONS.length} functions • Right-click for more</span>
        </div>
      </div>

      {/* ── Resize handle (bottom) ── */}
      {!expanded && onBlockHeightChange && (
        <div
          className="h-2 bg-gray-100 border-t border-gray-200 cursor-row-resize flex items-center justify-center hover:bg-indigo-100 transition-colors group shrink-0"
          onMouseDown={(e) => {
            e.preventDefault();
            setIsBlockResizing(true);
            resizeStartRef.current = { startY: e.clientY, startH: blockHeight || 420 };
          }}
        >
          <GripHorizontal className="w-4 h-3 text-gray-300 group-hover:text-indigo-400" />
        </div>
      )}
    </div>
  );
});

export default SpreadsheetBlock;
