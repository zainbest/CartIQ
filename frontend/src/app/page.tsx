"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity, AlertCircle, ArrowDownRight, ArrowUpRight, BarChart3, BrainCircuit,
  CheckCircle2, ChevronDown, Clock3, Database, Download, Gauge, LayoutDashboard,
  Lightbulb, Menu, MousePointerClick, Package, RefreshCw, Search, Settings,
  ShieldCheck, ShoppingBag, Sun, Moon, Sparkles, Target, TrendingUp, Users, X,
  Zap, Radio, ShoppingCart, UserRoundSearch, Megaphone, FlaskConical, FileText,
  Plug, SlidersHorizontal, LockKeyhole, CircleHelp
} from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis
} from "recharts";

const API = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

type Overview = {
  total_sessions: number; purchases: number; non_purchases: number;
  purchase_rate: number; non_purchase_rate: number; average_page_value: number;
  average_bounce_rate: number; average_exit_rate: number; returning_visitors: number;
  new_visitors: number; weekend_sessions: number;
};
type Analytics = {
  monthly: { Month: string; sessions: number; purchases: number; conversion_rate: number }[];
  visitor_types: { VisitorType: string; sessions: number; purchases: number; conversion_rate: number }[];
  weekend: { Weekend: boolean; sessions: number; purchases: number; conversion_rate: number }[];
  traffic_types: { TrafficType: number; sessions: number; purchases: number; conversion_rate: number }[];
};
type ModelMetric = {
  Model: string; Accuracy: number; Precision: number; Recall: number;
  "F1 Score": number; "ROC-AUC": number; "Overall Score": number;
};
type Prediction = {
  prediction: number; result: string; purchase_probability: number;
  non_purchase_probability: number; model: string; message: string;
};
type HistoryItem = Prediction & { id: number; date: string };

const nav = [
  { label: "Overview", icon: LayoutDashboard, group: "WORKSPACE", live: true },
  { label: "Live Store Activity", icon: Radio, group: "WORKSPACE", live: false },
  { label: "Purchase Intelligence", icon: Target, group: "INTELLIGENCE", live: true },
  { label: "Visitor Intelligence", icon: UserRoundSearch, group: "INTELLIGENCE", live: true },
  { label: "Behavioral Analytics", icon: Activity, group: "INTELLIGENCE", live: true },
  { label: "Abandoned Carts", icon: ShoppingCart, group: "INTELLIGENCE", live: false },
  { label: "AI Recommendations", icon: Lightbulb, group: "OPTIMIZATION", live: true },
  { label: "Offers & Campaigns", icon: Megaphone, group: "OPTIMIZATION", live: false },
  { label: "Conversion Simulator", icon: FlaskConical, group: "OPTIMIZATION", live: true },
  { label: "Performance Analytics", icon: BarChart3, group: "INSIGHTS", live: true },
  { label: "Reports & History", icon: FileText, group: "INSIGHTS", live: true },
  { label: "Store Integrations", icon: Plug, group: "SYSTEM", live: false },
  { label: "Settings", icon: Settings, group: "SYSTEM", live: true },
];

const initialForm = {
  Administrative: 1, Administrative_Duration: 30, Informational: 1,
  Informational_Duration: 20, ProductRelated: 10, ProductRelated_Duration: 300,
  BounceRates: 0.02, ExitRates: 0.04, PageValues: 0, SpecialDay: 0,
  Month: "Nov", OperatingSystems: 2, Browser: 2, Region: 1, TrafficType: 2,
  VisitorType: "Returning_Visitor", Weekend: false,
};
const fmt = (n?: number) => typeof n === "number" ? n.toLocaleString() : "â€”";
const pct = (n?: number) => typeof n === "number" ? `${n.toFixed(2)}%` : "â€”";

function Metric({ title, value, note, icon: Icon, tone = "green" }: {
  title: string; value: string; note: string; icon: React.ElementType; tone?: string;
}) {
  return <article className="metric-card">
    <div className="metric-head"><span>{title}</span><i className={`metric-icon ${tone}`}><Icon size={18}/></i></div>
    <strong className="metric-value">{value}</strong><small>{note}</small>
  </article>;
}
function Panel({ title, subtitle, children, action }: {
  title: string; subtitle?: string; children: React.ReactNode; action?: React.ReactNode;
}) {
  return <section className="panel"><div className="panel-heading"><div><h3>{title}</h3>{subtitle && <p>{subtitle}</p>}</div>{action}</div>{children}</section>;
}
function Intro({ eyebrow, title, description, action }: {
  eyebrow: string; title: string; description: string; action?: React.ReactNode;
}) {
  return <div className="page-intro"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}
function Empty({ loading }: { loading: boolean }) {
  return <div className="empty-state"><BarChart3 size={25}/><span>{loading ? "Loading dataâ€¦" : "No data available"}</span></div>;
}
function NumberField({ label, value, onChange, step = "1" }: {
  label: string; value: number; onChange: (n: number) => void; step?: string;
}) {
  return <label className="field"><span>{label}</span><input type="number" step={step} value={value} onChange={e => onChange(Number(e.target.value))}/></label>;
}
function SelectField({ label, value, options, onChange }: {
  label: string; value: string; options: string[]; onChange: (v: string) => void;
}) {
  return <label className="field"><span>{label}</span><select value={value} onChange={e => onChange(e.target.value)}>{options.map(o => <option key={o} value={o}>{o.replaceAll("_", " ")}</option>)}</select></label>;
}

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overview, setOverview] = useState<Overview | null>(null);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [models, setModels] = useState<ModelMetric[]>([]);
  const [modelName, setModelName] = useState("GradientBoostingClassifier");
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [form, setForm] = useState(initialForm);
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [predicting, setPredicting] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [search, setSearch] = useState("");
  const [discount, setDiscount] = useState(10);
  const [delivery, setDelivery] = useState("standard");

  const load = useCallback(async () => {
    setLoading(true); setApiError("");
    try {
      const responses = await Promise.all([
        fetch(`${API}/api/overview`), fetch(`${API}/api/analytics`), fetch(`${API}/api/performance`)
      ]);
      if (responses.some(r => !r.ok)) throw new Error("API request failed");
      const [o, a, p] = await Promise.all(responses.map(r => r.json()));
      setOverview(o); setAnalytics(a); setModels(p.models || []);
      setModelName(p.selected_model || "Configured model");
    } catch {
      setApiError("Backend unavailable. Start FastAPI on port 8000, then refresh.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    const t = localStorage.getItem("cartiq-theme");
    if (t === "light" || t === "dark") setTheme(t);
    try {
      const h = localStorage.getItem("cartiq-history");
      if (h) setHistory(JSON.parse(h));
    } catch { setHistory([]); }
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("cartiq-theme", theme);
  }, [theme]);

  const update = (key: keyof typeof initialForm, value: string | number | boolean) =>
    setForm(old => ({ ...old, [key]: value }));

  const saveHistory = (item: HistoryItem) => {
    setHistory(old => {
      const next = [item, ...old].slice(0, 100);
      localStorage.setItem("cartiq-history", JSON.stringify(next));
      return next;
    });
  };

  const predict = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setPredicting(true); setPrediction(null);
    try {
      const response = await fetch(`${API}/api/predict`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(typeof result.detail === "string" ? result.detail : "Check the input values.");
      setPrediction(result);
      saveHistory({ ...result, id: Date.now(), date: new Date().toLocaleString() });
    } catch (err) {
      setPrediction({ prediction: -1, result: "Prediction unavailable", purchase_probability: 0,
        non_purchase_probability: 0, model: "Unavailable",
        message: err instanceof Error ? err.message : "Prediction failed." });
    } finally { setPredicting(false); }
  };

  const filteredHistory = useMemo(() => history.filter(x =>
    `${x.result} ${x.model} ${x.date}`.toLowerCase().includes(search.toLowerCase())
  ), [history, search]);

  const intro = (eyebrow: string, title: string, description: string) =>
    <Intro eyebrow={eyebrow} title={title} description={description}/>;

  const renderOverview = () => <>
    <div className="hero-panel">
      <div><span className="eyebrow">COMMERCE INTELLIGENCE, MADE ACTIONABLE</span>
        <h1>Turn every shopping visit<br/><em>into an opportunity.</em></h1>
        <p>Understand visitor behavior, estimate purchase intent, and uncover smarter ways to improve the shopping experience.</p>
        <button className="btn btn-primary" onClick={() => setActive("Purchase Intelligence")}><Sparkles size={16}/> Run a purchase prediction</button>
      </div>
      <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-core"><img src="/cartiq-logo.png" alt="CartIQ logo"/></div><span className="float-chip chip-a"><TrendingUp size={15}/> Intelligence</span><span className="float-chip chip-b"><Target size={15}/> Purchase intent</span></div>
    </div>
    {apiError && <div className="alert error"><AlertCircle size={18}/>{apiError}<button onClick={load}>Retry</button></div>}
    <div className="section-line"><div><span className="eyebrow">DATA SNAPSHOT</span><h2>Store performance overview</h2></div><button className="btn btn-outline" onClick={load}><RefreshCw size={15}/> Refresh data</button></div>
    <div className="metrics-grid">
      <Metric title="Analyzed sessions" value={fmt(overview?.total_sessions)} note="Historical dataset records" icon={Users}/>
      <Metric title="Recorded purchases" value={fmt(overview?.purchases)} note="Sessions with purchase outcome" icon={ShoppingBag} tone="blue"/>
      <Metric title="Purchase rate" value={pct(overview?.purchase_rate)} note="Share of sessions with purchase" icon={TrendingUp} tone="purple"/>
      <Metric title="Non-purchase sessions" value={fmt(overview?.non_purchases)} note="No purchase recorded" icon={MousePointerClick} tone="amber"/>
    </div>
    <div className="content-grid two">
      <Panel title="Monthly shopping activity" subtitle="Sessions and purchases across recorded months">
        {analytics?.monthly?.length ? <div className="chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={analytics.monthly}><defs><linearGradient id="cartiqArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#16a477" stopOpacity={.24}/><stop offset="100%" stopColor="#16a477" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="Month"/><YAxis/><Tooltip/><Area dataKey="sessions" type="monotone" stroke="#16a477" fill="url(#cartiqArea)" strokeWidth={2.5}/><Area dataKey="purchases" type="monotone" stroke="#6378d7" fill="transparent" strokeWidth={2}/></AreaChart></ResponsiveContainer></div> : <Empty loading={loading}/>}
        <div className="legend"><span><i className="dot green"/> Sessions</span><span><i className="dot blue"/> Purchases</span></div>
      </Panel>
      <Panel title="Purchase distribution" subtitle="Purchase versus non-purchase sessions">
        {overview ? <><div className="donut-area"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={[{name:"Purchases",value:overview.purchases},{name:"No purchase",value:overview.non_purchases}]} dataKey="value" innerRadius={68} outerRadius={96} paddingAngle={3} stroke="none">{[0,1].map(i=><Cell key={i} fill={i===0?"#16a477":"#e7ece9"}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer><div className="donut-label"><strong>{pct(overview.purchase_rate)}</strong><span>Purchase rate</span></div></div><div className="split-legend"><span><i className="dot green"/> Purchases <b>{fmt(overview.purchases)}</b></span><span><i className="dot gray"/> No purchase <b>{fmt(overview.non_purchases)}</b></span></div></> : <Empty loading={loading}/>}
      </Panel>
    </div>
    <div className="metrics-grid three">
      <Metric title="Average bounce rate" value={pct(overview?.average_bounce_rate)} note="Across recorded sessions" icon={Activity} tone="amber"/>
      <Metric title="Average exit rate" value={pct(overview?.average_exit_rate)} note="Across recorded sessions" icon={ArrowDownRight} tone="purple"/>
      <Metric title="Returning visitors" value={fmt(overview?.returning_visitors)} note="Returning visitor sessions" icon={Users} tone="blue"/>
    </div>
    <Panel title="Platform readiness" subtitle="Current standalone prototype status">
      <div className="readiness-grid"><Status label="Dataset" value="Connected" good/><Status label="Prediction model" value={modelName} good/><Status label="Analytics API" value={apiError?"Unavailable":loading?"Checkingâ€¦":"Connected"} good={!apiError&&!loading}/><Status label="Live marketplace" value="Not connected Â· Planned"/></div>
    </Panel>
  </>;

  const renderPrediction = () => <>
    <Intro eyebrow="PREDICTIVE INTELLIGENCE" title="Purchase intelligence" description="Estimate purchase likelihood from a shopping-session profile using your trained machine-learning model."/>
    <div className="content-grid prediction-grid">
      <Panel title="Session profile" subtitle="Enter historical session features for prediction">
        <form onSubmit={predict}>
          <h4 className="form-heading">Browsing activity</h4><div className="form-grid">
            <NumberField label="Administrative pages" value={form.Administrative} onChange={v=>update("Administrative",v)}/>
            <NumberField label="Administrative duration" value={form.Administrative_Duration} onChange={v=>update("Administrative_Duration",v)}/>
            <NumberField label="Informational pages" value={form.Informational} onChange={v=>update("Informational",v)}/>
            <NumberField label="Informational duration" value={form.Informational_Duration} onChange={v=>update("Informational_Duration",v)}/>
            <NumberField label="Product-related pages" value={form.ProductRelated} onChange={v=>update("ProductRelated",v)}/>
            <NumberField label="Product-related duration" value={form.ProductRelated_Duration} onChange={v=>update("ProductRelated_Duration",v)}/>
            <NumberField label="Bounce rate (0â€“1)" step="0.001" value={form.BounceRates} onChange={v=>update("BounceRates",v)}/>
            <NumberField label="Exit rate (0â€“1)" step="0.001" value={form.ExitRates} onChange={v=>update("ExitRates",v)}/>
            <NumberField label="Page value" step="0.01" value={form.PageValues} onChange={v=>update("PageValues",v)}/>
            <NumberField label="Special day (0â€“1)" step="0.1" value={form.SpecialDay} onChange={v=>update("SpecialDay",v)}/>
          </div>
          <h4 className="form-heading">Visitor and session context</h4><div className="form-grid">
            <SelectField label="Month" value={form.Month} options={["Feb","Mar","May","June","Jul","Aug","Sep","Oct","Nov","Dec"]} onChange={v=>update("Month",v)}/>
            <SelectField label="Visitor type" value={form.VisitorType} options={["Returning_Visitor","New_Visitor","Other"]} onChange={v=>update("VisitorType",v)}/>
            <NumberField label="Operating system" value={form.OperatingSystems} onChange={v=>update("OperatingSystems",v)}/>
            <NumberField label="Browser" value={form.Browser} onChange={v=>update("Browser",v)}/>
            <NumberField label="Region" value={form.Region} onChange={v=>update("Region",v)}/>
            <NumberField label="Traffic type" value={form.TrafficType} onChange={v=>update("TrafficType",v)}/>
          </div>
          <label className="check-row"><input type="checkbox" checked={form.Weekend} onChange={e=>update("Weekend",e.target.checked)}/> Weekend session</label>
          <div className="form-actions"><button type="button" className="btn btn-outline" onClick={()=>{setForm(initialForm);setPrediction(null)}}>Reset</button><button className="btn btn-primary" disabled={predicting}>{predicting?<RefreshCw className="spin" size={16}/>:<Sparkles size={16}/>} {predicting?"Analyzingâ€¦":"Predict purchase intention"}</button></div>
        </form>
      </Panel>
      <div className="stack">
        <Panel title="Prediction outcome" subtitle="Estimated outcome for this session">
          {prediction ? prediction.prediction>=0 ? <div className="result-box"><div className={`result-icon ${prediction.prediction===1?"positive":"negative"}`}>{prediction.prediction===1?<CheckCircle2 size={29}/>:<AlertCircle size={29}/>}</div><span className="eyebrow">MODEL PREDICTION</span><h2>{prediction.result}</h2><strong className="probability">{pct(prediction.purchase_probability)}</strong><span className="muted">Estimated purchase probability</span><div className="progress"><i style={{width:`${Math.max(0,Math.min(100,prediction.purchase_probability))}%`}}/></div><div className="result-detail"><span>Non-purchase probability</span><b>{pct(prediction.non_purchase_probability)}</b></div><p>{prediction.message}</p><span className="model-chip">{prediction.model}</span></div> : <div className="alert error">{prediction.message}</div> : <div className="empty-result"><BrainCircuit size={34}/><h3>Ready to analyze</h3><p>Complete the session profile and run a prediction to see the result here.</p></div>}
        </Panel>
        <div className="notice"><ShieldCheck size={20}/><div><b>Transparent AI</b><p>This is a statistical estimate based on historical shopping-session patterns, not a guarantee of an individual visitorâ€™s behavior.</p></div></div>
      </div>
    </div>
  </>;

  const renderVisitors = () => <>
    {intro("VISITOR INTELLIGENCE","Understand visitor segments","Explore historical visitor-type patterns in the available shopping dataset.")}
    <div className="content-grid two">
      <Panel title="Visitor type comparison" subtitle="Sessions and recorded purchases">{analytics?.visitor_types?.length?<div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={analytics.visitor_types}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="VisitorType"/><YAxis/><Tooltip/><Bar dataKey="sessions" fill="#16a477" radius={[5,5,0,0]}/><Bar dataKey="purchases" fill="#6378d7" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></div>:<Empty loading={loading}/>}</Panel>
      <Panel title="Segment details" subtitle="Observed conversion rates"><div className="data-list">{(analytics?.visitor_types||[]).map(x=><div className="data-row" key={x.VisitorType}><div><b>{x.VisitorType.replaceAll("_"," ")}</b><small>{fmt(x.sessions)} sessions</small></div><strong>{pct(x.conversion_rate)}</strong></div>)}</div></Panel>
    </div>
    <div className="notice"><CircleHelp size={20}/><div><b>Interpretation</b><p>These are historical associations in the dataset. They do not prove that visitor type causes a purchase.</p></div></div>
  </>;

  const renderBehavior = () => <>
    {intro("BEHAVIORAL ANALYTICS","Explore shopping behavior","Analyze traffic sources, browsing activity, and session patterns from historical data.")}
    <div className="metrics-grid"><Metric title="Average bounce rate" value={pct(overview?.average_bounce_rate)} note="Across recorded sessions" icon={Activity}/><Metric title="Average exit rate" value={pct(overview?.average_exit_rate)} note="Across recorded sessions" icon={ArrowDownRight} tone="purple"/><Metric title="Average page value" value={overview?overview.average_page_value.toFixed(3):"â€”"} note="Dataset page-value metric" icon={Package} tone="blue"/><Metric title="Weekend sessions" value={fmt(overview?.weekend_sessions)} note="Recorded weekend sessions" icon={Clock3} tone="amber"/></div>
    <Panel title="Traffic source analysis" subtitle="Traffic types ranked by session volume">{analytics?.traffic_types?.length?<div className="chart tall"><ResponsiveContainer width="100%" height="100%"><BarChart data={analytics.traffic_types} layout="vertical"><CartesianGrid strokeDasharray="3 3" horizontal={false}/><XAxis type="number"/><YAxis dataKey="TrafficType" type="category"/><Tooltip/><Bar dataKey="sessions" fill="#16a477" radius={[0,5,5,0]}/></BarChart></ResponsiveContainer></div>:<Empty loading={loading}/>}</Panel>
    <Panel title="Weekend versus weekday" subtitle="Historical purchase rates"><div className="data-list">{(analytics?.weekend||[]).map(x=><div className="data-row" key={String(x.Weekend)}><div><b>{x.Weekend?"Weekend":"Weekday"}</b><small>{fmt(x.sessions)} sessions</small></div><strong>{pct(x.conversion_rate)}</strong></div>)}</div></Panel>
  </>;

  const renderRecommendations = () => {
    const items = [
      ["Relevant personalized offers","Consider a customer-relevant offer when a visitor shows product interest but does not proceed.","Personalization",Sparkles],
      ["Transparent bundles and pricing","Test seller-approved bundles and clear price options where margins allow.","Pricing",Package],
      ["Clear delivery alternatives","Make delivery cost, speed, and collection choices clear before checkout.","Convenience",ShoppingBag],
      ["Product information and comparison","Help visitors compare specifications, quality, and verified reviews.","Confidence",ShieldCheck],
      ["Reduce checkout friction","Review confusing forms, unexpected costs, and unnecessary checkout steps.","Experience",Zap],
      ["Helpful customer assistance","Offer support when product or delivery questions may be blocking a decision.","Support",Users],
    ] as const;
    return <>{intro("OPTIMIZATION WORKSPACE","AI recommendations","Customer-first conversion ideas for your commerce optimization workflow.")}<div className="prototype-banner"><BrainCircuit size={23}/><div><b>Recommendation framework Â· prototype</b><p>These are curated strategy ideas, not yet generated by a trained strategy-selection model or validated through live experiments.</p></div></div><div className="strategy-grid">{items.map(([title,desc,tag,Icon])=><article className="strategy-card" key={title}><div className="strategy-top"><i><Icon size={19}/></i><span>{tag}</span></div><h3>{title}</h3><p>{desc}</p><small>Suggested approach <CheckCircle2 size={14}/></small></article>)}</div><div className="notice"><ShieldCheck size={20}/><div><b>Responsible conversion design</b><p>Use honest pricing, genuine discounts, clear delivery terms, consent-based data collection, and no fabricated urgency or scarcity.</p></div></div></>;
  };

  const renderSimulator = () => {
    const baseline=overview?.purchase_rate??15.63;
    const delta=Math.max(0,(discount/100)*.12+(delivery==="express"?.015:delivery==="pickup"?.01:0));
    const scenario=Math.min(100,baseline*(1+delta));
    return <>{intro("SCENARIO LAB","Conversion simulator","Explore hypothetical experience changes and their possible trade-offs. This is not a causal forecast.")}<div className="content-grid two"><Panel title="Configure a scenario" subtitle="Adjust illustrative shopping experience settings"><div className="sim-control"><div className="sim-label"><label>Illustrative discount</label><b>{discount}%</b></div><input type="range" min="0" max="30" value={discount} onChange={e=>setDiscount(Number(e.target.value))}/><small>Actual margin impact is not calculated.</small></div><div className="sim-control"><label>Delivery option</label><select value={delivery} onChange={e=>setDelivery(e.target.value)}><option value="standard">Standard delivery</option><option value="express">Express delivery</option><option value="pickup">Pickup option</option></select><small>Compare hypothetical delivery choices.</small></div><div className="alert neutral"><CircleHelp size={17}/>The uplift assumption is hypothetical and is not learned from experiments.</div></Panel><Panel title="Illustrative scenario output" subtitle="Not a forecast or guaranteed improvement"><div className="scenario-result"><span>Dataset baseline purchase rate</span><strong>{pct(baseline)}</strong><ArrowUpRight size={20}/><span>Illustrative scenario rate</span><strong className="green-text">{pct(scenario)}</strong><small>Illustrative difference: +{(scenario-baseline).toFixed(2)} percentage points</small></div></Panel></div></>;
  };

  const renderPerformance = () => <>{intro("MODEL EVALUATION","Performance analytics","Compare models across multiple evaluation metricsâ€”not accuracy or F1 alone.")}<div className="prototype-banner"><BrainCircuit size={22}/><div><b>Active prediction model: {modelName}</b><p>The deployed model is loaded by the backend. The table contains the supplied model-comparison evaluation results.</p></div></div><Panel title="Model comparison" subtitle="Evaluation metrics shown as percentages"><div className="table-wrap"><table><thead><tr><th>Model</th><th>Accuracy</th><th>Precision</th><th>Recall</th><th>F1 score</th><th>ROC-AUC</th><th>Overall</th></tr></thead><tbody>{models.map(m=><tr key={m.Model}><td><b>{m.Model}</b></td><td>{pct(m.Accuracy*100)}</td><td>{pct(m.Precision*100)}</td><td>{pct(m.Recall*100)}</td><td>{pct(m["F1 Score"]*100)}</td><td>{pct(m["ROC-AUC"]*100)}</td><td><b>{pct(m["Overall Score"]*100)}</b></td></tr>)}</tbody></table>{!models.length&&<Empty loading={loading}/>}</div></Panel><div className="notice"><CircleHelp size={20}/><div><b>Evaluation note</b><p>Before deployment, validate class imbalance, calibration, data leakage, and performance on fresh unseen data.</p></div></div></>;

  const renderHistory = () => <>{intro("REPORTS & HISTORY","Prediction history","Review predictions made in this browser. Records are stored locally on this device.")}<Panel title="Recent prediction records" subtitle={`${history.length} stored records`} action={<button className="btn btn-outline btn-sm" onClick={()=>{setHistory([]);localStorage.removeItem("cartiq-history")}}>Clear history</button>}><div className="history-tools"><div className="search-box"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search prediction historyâ€¦"/></div><button className="btn btn-outline btn-sm" onClick={()=>{const csv=["Date,Result,Purchase Probability,Model",...filteredHistory.map(x=>`"${x.date}","${x.result}",${x.purchase_probability},"${x.model}"`)].join("\n");const blob=new Blob([csv],{type:"text/csv"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="cartiq-prediction-history.csv";a.click();URL.revokeObjectURL(url)}}><Download size={15}/> Export CSV</button></div>{filteredHistory.length?<div className="table-wrap"><table><thead><tr><th>Date</th><th>Prediction</th><th>Purchase probability</th><th>Model</th></tr></thead><tbody>{filteredHistory.map(x=><tr key={x.id}><td>{x.date}</td><td><span className={`status-label ${x.prediction===1?"success":"muted"}`}>{x.result}</span></td><td>{pct(x.purchase_probability)}</td><td>{x.model}</td></tr>)}</tbody></table></div>:<div className="empty-result"><Clock3 size={28}/><h3>No prediction records</h3><p>Run a prediction to create your first history record.</p></div>}</Panel></>;

  const renderSettings = () => <>{intro("WORKSPACE SETTINGS","Settings","Manage the local CartIQ prototype experience.")}<div className="content-grid two"><Panel title="Appearance" subtitle="Choose your preferred dashboard theme"><div className="setting-row"><div><b>Color theme</b><small>Switch between light and dark appearance.</small></div><button className="btn btn-outline" onClick={()=>setTheme(t=>t==="light"?"dark":"light")}>{theme==="light"?<Moon size={16}/>:<Sun size={16}/>} {theme==="light"?"Dark mode":"Light mode"}</button></div></Panel><Panel title="Backend connection" subtitle="Current API endpoint status"><div className="setting-row"><div><b>FastAPI service</b><small>{API}</small></div><span className={`status-label ${apiError?"muted":"success"}`}>{apiError?"Disconnected":"Connected"}</span></div><button className="btn btn-outline" onClick={load}><RefreshCw size={15}/> Test connection</button></Panel></div><div className="notice"><LockKeyhole size={20}/><div><b>Local data storage</b><p>Theme preference and prediction history are saved in this browser. No account-based synchronization is configured.</p></div></div></>;

  const planned = {
    "Live Store Activity": [Radio,"Live visitor and event stream","Connect a supported store platform and event pipeline to display current visitor activity."],
    "Abandoned Carts": [ShoppingCart,"Cart recovery workspace","Cart-level events and checkout state are not available in the current Kaggle dataset."],
    "Offers & Campaigns": [Megaphone,"Offers and campaign management","Campaign creation, delivery, audience targeting, and outcome tracking require a connected commerce platform."],
    "Store Integrations": [Plug,"Connect your commerce platform","Marketplace and store integrations are planned. No live store is currently connected."],
  } as const;

  const content = () => {
    switch(active) {
      case "Purchase Intelligence": return renderPrediction();
      case "Visitor Intelligence": return renderVisitors();
      case "Behavioral Analytics": return renderBehavior();
      case "AI Recommendations": return renderRecommendations();
      case "Conversion Simulator": return renderSimulator();
      case "Performance Analytics": return renderPerformance();
      case "Reports & History": return renderHistory();
      case "Settings": return renderSettings();
      case "Live Store Activity": case "Abandoned Carts": case "Offers & Campaigns": case "Store Integrations": {
        const [Icon,title,desc]=planned[active];
        return <div className="planned-wrap"><div className="planned-icon"><Icon size={34}/></div><span className="eyebrow">PLANNED MODULE</span><h1>{title}</h1><p>{desc}</p><span className="coming-pill">Coming in a future integration phase</span><div className="planned-note"><Database size={18}/>Current prototype uses historical Kaggle session data and does not receive live store events.</div></div>;
      }
      default: return renderOverview();
    }
  };

  return <div className={`app-shell ${theme}`}>
    {mobileOpen&&<button className="mobile-scrim" aria-label="Close menu" onClick={()=>setMobileOpen(false)}/>}
    <aside className={`sidebar ${mobileOpen?"open":""}`}>
      <div className="brand-row"><div className="brand-symbol"><img src="/cartiq-logo.png" alt="CartIQ logo"/></div><div className="brand-name"><b>Cart<span>IQ</span></b><small>AI COMMERCE INTELLIGENCE</small></div><button className="mobile-x" onClick={()=>setMobileOpen(false)}><X size={19}/></button></div>
      <div className="workspace-card"><div className="workspace-avatar">C</div><div><b>Commerce workspace</b><small>Standalone prototype</small></div><ChevronDown size={15}/></div>
      {["WORKSPACE","INTELLIGENCE","OPTIMIZATION","INSIGHTS","SYSTEM"].map(group=><div className="nav-group" key={group}><span className="nav-heading">{group}</span>{nav.filter(x=>x.group===group).map(item=>{const Icon=item.icon;return <button key={item.label} onClick={()=>{setActive(item.label);setMobileOpen(false)}} className={`nav-item ${active===item.label?"active":""}`}><Icon size={17}/><span>{item.label}</span>{!item.live&&<i className="nav-soon">SOON</i>}</button>})}</div>)}
      <div className="sidebar-bottom"><div className="sidebar-status"><span className="status-dot"/><div><b>Prototype mode</b><small>Store not connected</small></div></div><small className="sidebar-foot">CARTIQ Â· COMMERCE INTELLIGENCE</small></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="top-left"><button className="menu-trigger" onClick={()=>setMobileOpen(true)}><Menu size={20}/></button><div className="crumb">Workspace <span>/</span> <b>{active}</b></div></div><div className="top-actions"><span className={`api-state ${apiError?"offline":""}`}><i/> {apiError?"API disconnected":loading?"Connectingâ€¦":"API connected"}</span><button className="theme-btn" onClick={()=>setTheme(t=>t==="light"?"dark":"light")} aria-label="Toggle theme">{theme==="light"?<Moon size={17}/>:<Sun size={17}/>}</button><div className="profile-avatar">CI</div></div></header>
      <div className="page-body">{content()}<footer className="footer"><span>Â© 2026 CartIQ</span><span>AI commerce intelligence <i/> Standalone prototype</span></footer></div>
    </main>
  </div>;
}

function Status({label,value,good=false}:{label:string;value:string;good?:boolean}) {
  return <div className="readiness-item"><span>{label}</span><b className={good?"good":""}>{good&&<CheckCircle2 size={14}/>} {value}</b></div>;
}

