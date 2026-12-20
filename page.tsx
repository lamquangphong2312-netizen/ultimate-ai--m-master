'use client';
import { useMemo, useState } from 'react';

type Subject = { name: string; code: string; color: string; lessons: number; progress: number };
const subjects: Subject[] = [
  { name: 'Toán học', code: 'TOÁN', color: 'violet', lessons: 24, progress: 68 },
  { name: 'Vật lí', code: 'LÝ', color: 'blue', lessons: 18, progress: 42 },
  { name: 'Hóa học', code: 'HÓA', color: 'orange', lessons: 21, progress: 76 },
  { name: 'Sinh học', code: 'SINH', color: 'green', lessons: 16, progress: 25 },
  { name: 'Ngữ văn', code: 'VĂN', color: 'pink', lessons: 20, progress: 51 },
  { name: 'Tiếng Anh', code: 'ANH', color: 'cyan', lessons: 22, progress: 33 },
];
const modes = ['Học lý thuyết', 'Luyện bài tập', 'Luyện đề thi', 'Ôn cấp tốc', 'Sửa lỗi sai'];

export default function Home() {
  const [active, setActive] = useState('Tổng quan');
  const [mode, setMode] = useState(modes[0]);
  const [query, setQuery] = useState('');
  const [fileName, setFileName] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [done, setDone] = useState<string[]>([]);
  const [notice, setNotice] = useState('');
  const filtered = useMemo(() => subjects.filter(s => s.name.toLowerCase().includes(query.toLowerCase())), [query]);

  function askTutor() {
    if (!question.trim()) return;
    setAnswer('Khung trợ lý đã sẵn sàng. Để nhận lời giải AI thực tế, cần kết nối dịch vụ AI và cấu hình API key an toàn ở máy chủ. Hiện bản mẫu chưa gửi câu hỏi ra dịch vụ bên ngoài.');
  }

  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">U</div><div><b>ULTIMATE</b><span>AI EXAM MASTER</span></div></div>
      <div className="side-label">KHÔNG GIAN HỌC TẬP</div>
      {['Tổng quan','Môn học','Trợ lý AI','Luyện đề','Theo dõi tiến độ'].map((item, i) => <button key={item} className={`nav-item ${active===item?'selected':''}`} onClick={()=>setActive(item)}><span>{['⌂','▦','✧','▤','◷'][i]}</span>{item}</button>)}
      <div className="side-bottom"><div className="avatar">HS</div><div><b>Học sinh</b><small>Lớp 10–12</small></div><span className="online-dot"/></div>
    </aside>
    <section className="content">
      <header className="topbar"><div><span className="eyebrow">THỨ HAI · KHÔNG GIAN ÔN THI</span><h1>{active === 'Tổng quan' ? 'Chào bạn, sẵn sàng học chưa?' : active}</h1></div><div className="top-actions"><span className="streak">✦ 7 ngày học tập</span><div className="profile">P</div></div></header>
      {active === 'Tổng quan' && <>
        <section className="hero"><div className="hero-copy"><span className="pill">✦ YOUR PERSONAL STUDY SPACE</span><h2>Chinh phục kỳ thi<br/><em>bằng chiến lược thông minh.</em></h2><p>Lập kế hoạch, luyện tập và theo dõi tiến độ học tập trong một không gian duy nhất.</p><button className="primary" onClick={()=>setActive('Môn học')}>Bắt đầu học <span>→</span></button></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="book">✧<small>FOCUS<br/>ON YOUR GOAL</small></div><div className="float-card">✦ <b>Study smarter</b><small>Every day counts</small></div></div></section>
        <section className="stats"><div className="stat-card"><span>THỜI GIAN HỌC</span><b>12.5 <small>giờ</small></b><small className="positive">↑ Tuần này</small></div><div className="stat-card"><span>BÀI ĐÃ HOÀN THÀNH</span><b>{done.length + 18}</b><small>Trong tháng này</small></div><div className="stat-card"><span>ĐỘ CHÍNH XÁC</span><b>82<small>%</small></b><small className="positive">Mục tiêu: 90%</small></div><div className="stat-card"><span>CHUỖI HỌC TẬP</span><b>7 <small>ngày</small></b><small>Giữ nhịp học nhé!</small></div></section>
        <section className="section-head"><div><span className="eyebrow">PERSONALIZED LEARNING</span><h3>Môn học của bạn</h3></div><button className="text-btn" onClick={()=>setActive('Môn học')}>Xem tất cả →</button></section>
        <div className="subject-grid">{subjects.slice(0,4).map(s=><SubjectCard key={s.code} s={s} onClick={()=>{setQuery(s.name);setActive('Môn học')}}/>)}</div>
        <section className="section-head"><div><span className="eyebrow">CHOOSE YOUR METHOD</span><h3>Chế độ học tập</h3></div></section>
        <div className="mode-grid">{modes.map((m,i)=><button key={m} className={`mode-card ${mode===m?'mode-active':''}`} onClick={()=>setMode(m)}><span>{['◈','✎','▤','⚡','↻'][i]}</span><b>{m}</b><small>{['Nắm vững kiến thức nền tảng','Củng cố từng dạng bài','Mô phỏng kỳ thi thực tế','Tập trung phần kiến thức trọng tâm','Nhận diện câu hỏi thường sai'][i]}</small></button>)}</div>
      </>}
      {active === 'Môn học' && <><section className="section-head"><div><span className="eyebrow">YOUR SUBJECTS</span><h3>Chọn môn muốn ôn tập</h3></div></section><input className="search" placeholder="Tìm môn học..." value={query} onChange={e=>setQuery(e.target.value)}/><div className="subject-grid">{filtered.map(s=><SubjectCard key={s.code} s={s} onClick={()=>setNotice(`Bạn đã chọn ${s.name}. Hãy chọn chế độ học tập ở trang Tổng quan.`)}/>)}</div>{notice&&<p className="notice">{notice}</p>}</>}
      {active === 'Trợ lý AI' && <section className="panel tutor"><span className="pill">✧ AI STUDY ASSISTANT</span><h2>Hỏi bài cùng trợ lý học tập</h2><p>Nhập câu hỏi hoặc mô tả phần kiến thức bạn đang cần hỗ trợ.</p><textarea value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ví dụ: Giải thích quy tắc octet và cho ví dụ..."/><button className="primary" onClick={askTutor}>Gửi câu hỏi →</button>{answer&&<div className="answer"><b>Trợ lý học tập</b><p>{answer}</p></div>}<p className="muted">Bản hiện tại là giao diện mẫu; chức năng trả lời AI cần được kết nối API trước khi sử dụng.</p></section>}
      {active === 'Luyện đề' && <section className="panel"><span className="eyebrow">EXAM PRACTICE</span><h2>Tạo phiên luyện đề</h2><p>Chọn môn và chế độ để bắt đầu ôn tập.</p><div className="select-row"><select aria-label="Chọn môn">{subjects.map(s=><option key={s.code}>{s.name}</option>)}</select><select aria-label="Chọn thời lượng"><option>15 phút</option><option>30 phút</option><option>45 phút</option><option>90 phút</option></select></div><button className="primary" onClick={()=>setNotice('Mẫu luyện đề đã được chọn. Ngân hàng câu hỏi sẽ được bổ sung ở phiên bản tiếp theo.')}>Tạo phiên luyện đề →</button>{notice&&<p className="notice">{notice}</p>}</section>}
      {active === 'Theo dõi tiến độ' && <section className="panel"><span className="eyebrow">YOUR PROGRESS</span><h2>Tiến độ học tập</h2><p>Đánh dấu các mục tiêu bạn đã hoàn thành hôm nay.</p>{['Ôn lại công thức Toán','Làm 10 câu Hóa học','Đọc lại ghi chú Vật lí','Học 15 từ vựng tiếng Anh'].map(x=><label className="check-row" key={x}><input type="checkbox" checked={done.includes(x)} onChange={e=>setDone(old=>e.target.checked?[...old,x]:old.filter(v=>v!==x))}/>{x}</label>)}<p className="notice">Đã hoàn thành {done.length}/4 mục tiêu hôm nay.</p></section>}
      <footer>ULTIMATE AI EXAM MASTER <span>·</span> Học thông minh, tiến bộ mỗi ngày.</footer>
    </section>
  </main>;
}
function SubjectCard({s,onClick}:{s:Subject;onClick:()=>void}) { return <button className="subject-card" onClick={onClick}><div className={`subject-icon ${s.color}`}>{s.code.slice(0,2)}</div><div className="subject-info"><b>{s.name}</b><small>{s.lessons} chuyên đề</small></div><span className="arrow">↗</span><div className="progress"><i style={{width:`${s.progress}%`}}/></div><small className="progress-label">{s.progress}% hoàn thành</small></button>; }
