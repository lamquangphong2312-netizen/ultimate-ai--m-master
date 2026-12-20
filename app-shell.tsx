 "use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BookOpen, BrainCircuit, Camera, ChartNoAxesCombined, ChevronLeft, ChevronRight, ClipboardList, GraduationCap, LayoutDashboard, Menu, Moon, Sun, Target, X } from "lucide-react";

const nav = [
  { href: "/", label: "Tổng quan", icon: LayoutDashboard },
  { href: "/solve", label: "Giải bài bằng ảnh", icon: Camera },
  { href: "/tutor", label: "AI gia sư", icon: BrainCircuit },
  { href: "/plan", label: "Lộ trình cấp tốc", icon: Target },
  { href: "/practice", label: "Luyện đề", icon: ClipboardList },
  { href: "/insights", label: "Phân tích học tập", icon: ChartNoAxesCombined }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [light, setLight] = useState(false);
  return <div className={light ? "app light" : "app"}>
    <aside className={`sidebar ${collapsed ? "collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}>
      <div className="brand"><div className="brand-mark"><GraduationCap size={22}/></div>{!collapsed && <div><b>ULTIMATE AI</b><span>EXAM MASTER</span></div>}<button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Đóng menu"><X size={18}/></button></div>
      <div className="workspace-label">{!collapsed && "WORKSPACE"}</div>
      <nav>{nav.map(item => { const Icon = item.icon; const active = pathname === item.href; return <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={`nav-link ${active ? "active" : ""}`} title={collapsed ? item.label : undefined}><Icon size={18}/>{!collapsed && <span>{item.label}</span>}{active && !collapsed && <i/>}</Link>; })}</nav>
      {!collapsed && <div className="sidebar-bottom"><div className="upgrade-card"><div className="upgrade-icon"><BrainCircuit size={18}/></div><b>Học thông minh hơn</b><p>Kết nối AI để mở khóa gia sư và phân tích đề.</p><span className="status-pill"><i/> Sẵn sàng cấu hình</span></div><div className="sidebar-foot">LEARN SMARTER. MASTER FASTER.</div></div>}
      <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)} aria-label="Thu gọn menu">{collapsed ? <ChevronRight size={17}/> : <ChevronLeft size={17}/>}</button>
    </aside>
    <main className="main-area">
      <header className="topbar"><button className="icon-btn mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Mở menu"><Menu size={19}/></button><div className="breadcrumb">Workspace <span>/</span> <b>{nav.find(n => n.href === pathname)?.label || "Tổng quan"}</b></div><div className="top-actions"><span className="api-status"><i/> AI API chưa xác minh</span><button className="icon-btn" onClick={() => setLight(!light)} aria-label="Đổi giao diện">{light ? <Moon size={18}/> : <Sun size={18}/>}</button><div className="avatar">U</div></div></header>
      <div className="page-content">{children}</div>
      <footer className="app-footer">ULTIMATE AI EXAM MASTER <span>•</span> Learn Smarter. Master Faster. Ace Every Exam.</footer>
    </main>
    {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Đóng menu"/>}
  </div>;
}