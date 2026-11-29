import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Activity, ArrowDownRight, ArrowUpRight, BarChart3, Bell, Boxes, ClipboardCheck, FileText, LayoutDashboard, Menu, Package, Search, Settings, Truck, X } from 'lucide-react';
import './styles.css';

const nav = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'inventory', label: 'Inventory', icon: Boxes },
  { id: 'logistics', label: 'Logistics', icon: Truck },
  { id: 'quality', label: 'Quality', icon: ClipboardCheck },
  { id: 'documents', label: 'Documents', icon: FileText },
];

const stock = [
  { name: 'Packaging boxes · Medium', sku: 'PKG-0024', category: 'Packaging', qty: 1240, status: 'Healthy' },
  { name: 'Pallet stretch film', sku: 'SUP-0108', category: 'Supplies', qty: 86, status: 'Low stock' },
  { name: 'Reusable plastic crates', sku: 'LOG-0031', category: 'Logistics', qty: 420, status: 'Healthy' },
  { name: 'Thermal labels', sku: 'PKG-0012', category: 'Packaging', qty: 32, status: 'Low stock' },
];

function App() {
  const [active, setActive] = useState('overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const current = nav.find(item => item.id === active) || nav[0];
  const filteredStock = stock.filter(item => `${item.name} ${item.sku} ${item.category}`.toLowerCase().includes(query.toLowerCase()));

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark">O</div><div><strong>OBE</strong><span>BUSINESS ECOSYSTEM</span></div><button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <div className="workspace"><div className="workspace-avatar">OD</div><div><strong>Operations demo</strong><small>Starter workspace</small></div><span className="chevron">⌄</span></div>
      <div className="nav-label">OPERATIONS</div>
      <nav>{nav.map(item => { const Icon = item.icon; return <button key={item.id} className={`nav-item ${active === item.id ? 'active' : ''}`} onClick={() => { setActive(item.id); setMobileOpen(false); }}><Icon size={18}/><span>{item.label}</span>{item.id === 'quality' && <i className="nav-dot"/>}</button>; })}</nav>
      <div className="sidebar-bottom"><button className="nav-item"><Settings size={18}/><span>Settings</span></button><div className="profile"><div className="profile-avatar">RM</div><div><strong>Project owner</strong><small>OBE prototype</small></div><span className="more">···</span></div></div>
    </aside>
    {mobileOpen && <button className="scrim" onClick={() => setMobileOpen(false)} aria-label="Close navigation"/>}
    <main className="main-area">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20}/></button><div className="breadcrumb">Workspace <span>/</span> <strong>{current.label}</strong></div><div className="top-actions"><div className="searchbox"><Search size={16}/><input placeholder="Search anything..." value={query} onChange={e => setQuery(e.target.value)} /></div><button className="icon-button" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-avatar">RM</div></div></header>
      <div className="content">
        <div className="page-heading"><div><div className="eyebrow">OPERATIONS CENTER <span>•</span> DEMO DATA</div><h1>{active === 'overview' ? 'Good morning' : current.label}<span>{active === 'overview' ? ', welcome back.' : ' overview.'}</span></h1><p>{active === 'overview' ? 'Here is what is happening across your operation today.' : `A first look at the ${current.label.toLowerCase()} module in Open Business Ecosystem.`}</p></div><button className="date-button">November 2026 <span>⌄</span></button></div>
        {active === 'overview' ? <Overview onNavigate={setActive}/> : <ModuleView active={active} rows={filteredStock}/>}
        <footer><span>OBE · Open Business Ecosystem</span><span>Early prototype · Illustrative data only</span></footer>
      </div>
    </main>
  </div>;
}

function Overview({ onNavigate }) {
  return <>
    <section className="metric-grid">
      <Metric title="Inventory items" value="1,248" change="8.2%" note="vs. last month" up icon={Package} color="blue"/>
      <Metric title="Open shipments" value="36" change="4.5%" note="vs. last week" up={false} icon={Truck} color="purple"/>
      <Metric title="Quality checks" value="92.8%" change="2.4%" note="vs. last month" up icon={ClipboardCheck} color="green"/>
      <Metric title="Pending documents" value="14" change="3 items" note="awaiting review" up={false} icon={FileText} color="orange"/>
    </section>
    <section className="dashboard-grid">
      <div className="panel chart-panel"><div className="panel-head"><div><h2>Operational activity</h2><p>Illustrative activity over the last 7 days</p></div><button className="subtle-button">This week⌄</button></div><div className="chart-legend"><span><i className="legend-blue"/> Inbound</span><span><i className="legend-purple"/> Dispatch</span></div><div className="chart"><div className="y-labels"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><div className="chart-main"><div className="grid-lines"><i/><i/><i/><i/><i/></div><svg viewBox="0 0 700 220" preserveAspectRatio="none" role="img" aria-label="Illustrative inbound and dispatch activity line chart"><defs><linearGradient id="fillBlue" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4c8df6" stopOpacity=".2"/><stop offset="1" stopColor="#4c8df6" stopOpacity="0"/></linearGradient></defs><path d="M0 150 C40 140 55 110 100 120 S160 155 200 108 S270 88 300 102 S360 70 400 85 S470 125 500 76 S570 55 600 72 S660 38 700 45 L700 220 L0 220Z" fill="url(#fillBlue)"/><path d="M0 150 C40 140 55 110 100 120 S160 155 200 108 S270 88 300 102 S360 70 400 85 S470 125 500 76 S570 55 600 72 S660 38 700 45" fill="none" stroke="#4c8df6" strokeWidth="3"/><path d="M0 180 C50 170 60 155 100 165 S160 125 200 150 S260 135 300 145 S360 110 400 132 S460 145 500 120 S560 130 600 105 S660 110 700 88" fill="none" stroke="#9b83ed" strokeWidth="3" strokeDasharray="5 4"/></svg><div className="x-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div></div></div>
      <div className="panel alerts-panel"><div className="panel-head"><div><h2>Needs attention</h2><p>Items to review</p></div><span className="count-pill">3</span></div><Alert icon={Package} tone="orange" title="Low stock detected" text="Thermal labels · 32 units remaining" time="Inventory · Sample alert"/><Alert icon={Truck} tone="blue" title="Shipment awaiting dispatch" text="Order OBE-2048 · Scheduled today" time="Logistics · Sample alert"/><Alert icon={ClipboardCheck} tone="purple" title="Quality review pending" text="Batch QA-118 · Inspection required" time="Quality · Sample alert"/><button className="view-all" onClick={() => onNavigate('inventory')}>View operational items <span>→</span></button></div>
    </section>
    <section className="panel table-panel"><div className="panel-head"><div><h2>Inventory snapshot</h2><p>A quick view of selected stock items</p></div><button className="text-button" onClick={() => onNavigate('inventory')}>View inventory →</button></div><InventoryTable rows={stock.slice(0,3)}/></section>
    <div className="prototype-note"><Activity size={17}/><span><strong>Prototype notice:</strong> All figures and alerts shown here are sample data created for interface demonstration.</span></div>
  </>;
}

function Metric({ title, value, change, note, up, icon: Icon, color }) { return <div className="metric-card"><div className="metric-top"><span>{title}</span><div className={`metric-icon ${color}`}><Icon size={18}/></div></div><div className="metric-value">{value}</div><div className="metric-foot"><span className={up ? 'positive' : 'neutral'}>{up ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>} {change}</span><span>{note}</span></div></div>; }
function Alert({ icon: Icon, tone, title, text, time }) { return <div className="alert-row"><div className={`alert-icon ${tone}`}><Icon size={17}/></div><div className="alert-copy"><strong>{title}</strong><span>{text}</span><small>{time}</small></div></div>; }
function InventoryTable({ rows }) { return <div className="table-wrap"><table><thead><tr><th>ITEM</th><th>SKU</th><th>CATEGORY</th><th>AVAILABLE</th><th>STATUS</th></tr></thead><tbody>{rows.map(row => <tr key={row.sku}><td><strong>{row.name}</strong></td><td className="muted-cell">{row.sku}</td><td>{row.category}</td><td>{row.qty.toLocaleString()}</td><td><span className={`status ${row.status === 'Healthy' ? 'healthy' : 'low'}`}>{row.status}</span></td></tr>)}</tbody></table></div>; }
function ModuleView({ active, rows }) {
  const descriptions = { inventory: 'Monitor stock availability and identify items that may need replenishment.', logistics: 'A sample view of inbound, storage, and dispatch activities.', quality: 'A starting point for tracking inspections and quality follow-up.', documents: 'A future home for procedures, records, and controlled documents.' };
  return <section className="panel module-panel"><div className="panel-head"><div><h2>{nav.find(n => n.id === active)?.label} workspace</h2><p>{descriptions[active]}</p></div><span className="demo-tag">DEMO MODULE</span></div>{active === 'inventory' ? <><div className="module-summary"><div><span>Tracked sample items</span><strong>4</strong></div><div><span>Low-stock items</span><strong>2</strong></div><div><span>Sample categories</span><strong>3</strong></div></div><InventoryTable rows={rows}/></> : <div className="empty-state"><div className="empty-icon">{active === 'logistics' ? <Truck/> : active === 'quality' ? <ClipboardCheck/> : <FileText/>}</div><h3>{active === 'logistics' ? 'Logistics module foundation' : active === 'quality' ? 'Quality module foundation' : 'Document management foundation'}</h3><p>This section is part of the initial product concept. Its workflows, data model, and business rules will be defined in upcoming development stages.</p><span>Planned for a future iteration</span></div>}</section>;
}

createRoot(document.getElementById('root')).render(<App/>);
