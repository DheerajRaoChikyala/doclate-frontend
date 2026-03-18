import React, { useState, useMemo } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import {
  X, BarChart3, TrendingUp, PieChart as PieIcon, Activity,
  Maximize2, Minimize2, Palette, Settings, Download, ChevronDown,
  ScatterChart as ScatterIcon, Hexagon,
} from "lucide-react";

export type ChartType = "bar" | "line" | "pie" | "area" | "scatter" | "radar" | "stacked-bar" | "grouped-bar";

interface ChartData {
  labels: string[];
  series: { name: string; values: number[]; color?: string }[];
}

interface SpreadsheetChartProps {
  data: ChartData;
  title?: string;
  onClose?: () => void;
  defaultType?: ChartType;
}

const CHART_COLORS = [
  "#6366f1", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6",
  "#06b6d4", "#f97316", "#ec4899", "#14b8a6", "#84cc16",
];

const chartTypeOptions: { type: ChartType; icon: React.ElementType; label: string }[] = [
  { type: "bar", icon: BarChart3, label: "Bar" },
  { type: "stacked-bar", icon: BarChart3, label: "Stacked Bar" },
  { type: "grouped-bar", icon: BarChart3, label: "Grouped Bar" },
  { type: "line", icon: TrendingUp, label: "Line" },
  { type: "area", icon: Activity, label: "Area" },
  { type: "pie", icon: PieIcon, label: "Pie" },
  { type: "scatter", icon: ScatterIcon, label: "Scatter" },
  { type: "radar", icon: Hexagon, label: "Radar" },
];

export function SpreadsheetChart({ data, title = "Chart", onClose, defaultType = "bar" }: SpreadsheetChartProps) {
  const [chartType, setChartType] = useState<ChartType>(defaultType);
  const [expanded, setExpanded] = useState(false);
  const [showLegend, setShowLegend] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [colorScheme, setColorScheme] = useState(0);

  const colorSchemes = [
    CHART_COLORS,
    ["#3b82f6", "#22c55e", "#eab308", "#ef4444", "#a855f7", "#06b6d4", "#f97316", "#ec4899", "#64748b", "#84cc16"],
    ["#1e293b", "#475569", "#64748b", "#94a3b8", "#cbd5e1", "#e2e8f0", "#f1f5f9", "#0f172a", "#334155", "#6b7280"],
    ["#dc2626", "#ea580c", "#d97706", "#ca8a04", "#65a30d", "#16a34a", "#059669", "#0891b2", "#2563eb", "#7c3aed"],
  ];
  const activeColors = colorSchemes[colorScheme];

  const chartData = useMemo(() => {
    return data.labels.map((label, i) => {
      const point: Record<string, string | number> = { name: label };
      data.series.forEach((s) => {
        point[s.name] = s.values[i] ?? 0;
      });
      return point;
    });
  }, [data]);

  const pieData = useMemo(() => {
    if (data.series.length === 0) return [];
    const series = data.series[0];
    return data.labels.map((label, i) => ({
      name: label,
      value: series.values[i] ?? 0,
    }));
  }, [data]);

  const exportChart = () => {
    const svgEl = document.querySelector(".recharts-wrapper svg");
    if (!svgEl) { return; }
    const svgData = new XMLSerializer().serializeToString(svgEl);
    const blob = new Blob([svgData], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderChart = () => {
    const height = expanded ? 500 : 300;
    switch (chartType) {
      case "bar":
      case "grouped-bar":
        return (
          <ResponsiveContainer width="100%" height={height}>
            <BarChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 20 }}>
              {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />}
              <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid #e2e8f0" }} />
              {showLegend && <Legend wrapperStyle={{ fontSize: 10 }} />}
              {data.series.map((s, i) => (
                <Bar key={s.name} dataKey={s.name} fill={activeColors[i % activeColors.length]} radius={[4, 4, 0, 0]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        );
      case "stacked-bar":
        return (
          <ResponsiveContainer width="100%" height={height}>
            <BarChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 20 }}>
              {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />}
              <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid #e2e8f0" }} />
              {showLegend && <Legend wrapperStyle={{ fontSize: 10 }} />}
              {data.series.map((s, i) => (
                <Bar key={s.name} dataKey={s.name} stackId="stack" fill={activeColors[i % activeColors.length]} radius={i === data.series.length - 1 ? [4, 4, 0, 0] : undefined} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        );
      case "line":
        return (
          <ResponsiveContainer width="100%" height={height}>
            <LineChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 20 }}>
              {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />}
              <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid #e2e8f0" }} />
              {showLegend && <Legend wrapperStyle={{ fontSize: 10 }} />}
              {data.series.map((s, i) => (
                <Line key={s.name} type="monotone" dataKey={s.name} stroke={activeColors[i % activeColors.length]} strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        );
      case "area":
        return (
          <ResponsiveContainer width="100%" height={height}>
            <AreaChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 20 }}>
              {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />}
              <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid #e2e8f0" }} />
              {showLegend && <Legend wrapperStyle={{ fontSize: 10 }} />}
              {data.series.map((s, i) => (
                <Area key={s.name} type="monotone" dataKey={s.name} stroke={activeColors[i % activeColors.length]} fill={activeColors[i % activeColors.length]} fillOpacity={0.15} strokeWidth={2} />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        );
      case "pie":
        return (
          <ResponsiveContainer width="100%" height={height}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={expanded ? 180 : 100} innerRadius={expanded ? 80 : 40} dataKey="value" label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`} labelLine={{ strokeWidth: 1 }} paddingAngle={2}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={activeColors[i % activeColors.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid #e2e8f0" }} />
              {showLegend && <Legend wrapperStyle={{ fontSize: 10 }} />}
            </PieChart>
          </ResponsiveContainer>
        );
      case "scatter":
        return (
          <ResponsiveContainer width="100%" height={height}>
            <ScatterChart margin={{ top: 10, right: 20, left: 10, bottom: 20 }}>
              {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />}
              <XAxis dataKey="name" tick={{ fontSize: 10 }} name="Category" />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid #e2e8f0" }} />
              {showLegend && <Legend wrapperStyle={{ fontSize: 10 }} />}
              {data.series.map((s, i) => (
                <Scatter key={s.name} name={s.name} data={chartData} dataKey={s.name} fill={activeColors[i % activeColors.length]} />
              ))}
            </ScatterChart>
          </ResponsiveContainer>
        );
      case "radar":
        return (
          <ResponsiveContainer width="100%" height={height}>
            <RadarChart data={chartData} cx="50%" cy="50%" outerRadius={expanded ? 180 : 100}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="name" tick={{ fontSize: 9 }} />
              <PolarRadiusAxis tick={{ fontSize: 9 }} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid #e2e8f0" }} />
              {showLegend && <Legend wrapperStyle={{ fontSize: 10 }} />}
              {data.series.map((s, i) => (
                <Radar key={s.name} name={s.name} dataKey={s.name} stroke={activeColors[i % activeColors.length]} fill={activeColors[i % activeColors.length]} fillOpacity={0.15} />
              ))}
            </RadarChart>
          </ResponsiveContainer>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col ${expanded ? "fixed inset-4 z-50 shadow-2xl" : ""}`}>
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 bg-gradient-to-r from-violet-50 to-indigo-50 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-violet-500 rounded flex items-center justify-center">
            <BarChart3 className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-[13px] text-gray-900" style={{ fontWeight: 600 }}>{title}</span>
          <span className="text-[10px] text-violet-500 bg-violet-50 px-1.5 py-0.5 rounded border border-violet-200" style={{ fontWeight: 500 }}>
            {data.series.length} series • {data.labels.length} points
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setShowSettings(!showSettings)} className={`p-1.5 rounded-md transition-colors ${showSettings ? "bg-violet-100 text-violet-600" : "hover:bg-gray-100 text-gray-500"}`} title="Settings">
            <Settings className="w-3.5 h-3.5" />
          </button>
          <button onClick={exportChart} className="p-1.5 hover:bg-gray-100 rounded-md text-gray-500" title="Export SVG">
            <Download className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => setExpanded(!expanded)} className="p-1.5 hover:bg-gray-100 rounded-md text-gray-500" title={expanded ? "Minimize" : "Maximize"}>
            {expanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
          {onClose && (
            <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-md text-gray-400"><X className="w-3.5 h-3.5" /></button>
          )}
        </div>
      </div>

      {/* Chart type selector */}
      <div className="flex items-center gap-1 px-3 py-1.5 border-b border-gray-200 bg-gray-50/50 overflow-x-auto">
        {chartTypeOptions.map((opt) => (
          <button
            key={opt.type}
            onClick={() => setChartType(opt.type)}
            className={`flex items-center gap-1 px-2 py-1 rounded-md text-[10px] transition-colors whitespace-nowrap ${
              chartType === opt.type ? "bg-violet-100 text-violet-700 border border-violet-200" : "hover:bg-gray-100 text-gray-600"
            }`}
            style={{ fontWeight: chartType === opt.type ? 600 : 400 }}
          >
            <opt.icon className="w-3 h-3" />
            {opt.label}
          </button>
        ))}
      </div>

      {/* Settings panel */}
      {showSettings && (
        <div className="flex items-center gap-4 px-3 py-2 border-b border-gray-200 bg-violet-50/30">
          <label className="flex items-center gap-1.5 text-[11px] text-gray-600">
            <input type="checkbox" checked={showGrid} onChange={(e) => setShowGrid(e.target.checked)} className="rounded border-gray-300 text-violet-600 w-3.5 h-3.5" />
            Grid
          </label>
          <label className="flex items-center gap-1.5 text-[11px] text-gray-600">
            <input type="checkbox" checked={showLegend} onChange={(e) => setShowLegend(e.target.checked)} className="rounded border-gray-300 text-violet-600 w-3.5 h-3.5" />
            Legend
          </label>
          <div className="flex items-center gap-1.5">
            <Palette className="w-3 h-3 text-gray-500" />
            <span className="text-[11px] text-gray-500">Theme:</span>
            {colorSchemes.map((_, i) => (
              <button
                key={i}
                onClick={() => setColorScheme(i)}
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${colorScheme === i ? "border-violet-500" : "border-gray-300"}`}
                style={{ background: `linear-gradient(135deg, ${colorSchemes[i][0]}, ${colorSchemes[i][1]})` }}
                title={`Theme ${i + 1}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Chart area */}
      <div className={`${expanded ? "flex-1" : ""} p-4`}>
        {data.labels.length === 0 ? (
          <div className="flex items-center justify-center h-[200px] text-[12px] text-gray-400">
            Select a range of data to generate a chart
          </div>
        ) : (
          renderChart()
        )}
      </div>
    </div>
  );
}

export default SpreadsheetChart;
