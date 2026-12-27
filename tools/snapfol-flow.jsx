// 스냅폴 앱 화면 흐름 시안. tools/build_snapfol_flow.py 가 스토어 템플릿(play-screenshot.html)의 화면 컴포넌트와 합쳐 정적 HTML 로 만든다.

// 분석 중 화면 — UploadScreen.kt(PARSING) · SfShotScanBody.kt
function ScanBody(){
  const rows = [70, 54, 82, 60, 74];
  return (
    <div style={{ height:'100%', padding:'12px 20px 0', position:'relative' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <span style={{ color:SF.ink, display:'flex' }}><Icon n="back" size={20}/></span>
        <div style={{ display:'flex', alignItems:'center', gap:4, background:SF.bgAlt, border:`1px solid ${SF.line}`, padding:'4px 10px', borderRadius:999 }}>
          <Icon n="bolt" size={12} color={SF.ink}/><span className="num" style={{ fontSize:11.5, color:SF.ink, fontWeight:800 }}>10</span>
        </div>
      </div>
      <div style={{ textAlign:'center', marginTop:110 }}>
        <div style={{ fontSize:26, fontWeight:600, color:SF.ink, letterSpacing:'-0.02em' }}>AI가 분석하는 중</div>
        <div style={{ fontSize:12, color:SF.ink3, fontWeight:500, marginTop:8 }}>수 초 내에 결과가 표시됩니다.</div>
        <div style={{ position:'relative', width:170, height:340, margin:'36px auto 0', borderRadius:18, background:SF.bg, border:`1px solid ${SF.line}`, boxShadow:SF.shadow, overflow:'hidden', padding:'22px 16px' }}>
          <div style={{ width:52, height:7, borderRadius:4, background:SF.muted }}/>
          <div style={{ width:104, height:13, borderRadius:5, background:SF.ink2, marginTop:10 }}/>
          {rows.map((w,i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:8, marginTop:i ? 18 : 30 }}>
              <span style={{ width:24, height:24, borderRadius:999, background:SF.bgAlt, flexShrink:0 }}/>
              <span style={{ width:w*0.62, height:7, borderRadius:4, background:SF.line }}/>
              <span style={{ width:34, height:7, borderRadius:4, background:SF.muted, marginLeft:'auto' }}/>
            </div>
          ))}
          <div className="fx-scan" style={{ position:'absolute', left:0, right:0, top:'45%', height:3, background:SF.accent }}/>
        </div>
      </div>
      <div style={{ position:'absolute', left:0, right:0, bottom:32, background:SF.bg, display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, padding:'16px 20px' }}>
        <div style={{ padding:14, borderRadius:14, border:`1px solid ${SF.line}`, color:SF.ink2, fontSize:14, fontWeight:700, textAlign:'center' }}>취소</div>
        <div style={{ padding:14, borderRadius:14, background:SF.bgAlt, color:SF.muted, fontSize:14, fontWeight:800, textAlign:'center' }}>분석 중</div>
      </div>
    </div>
  );
}

// 가계부 — LedgerScreen.kt. 숫자는 design/store/play-store/tablet-raw/7-04-ledger.png(2026-12-26 실제 화면)와 같다.
function LedgerBody(){
  const D = { 1:['1,550'],2:['61,800'],3:['23,400'],4:['71,100'],5:['50만'],6:['13,400'],7:['73,800'],8:['32,300'],9:['13만'],10:['84,800','50만','385만'],12:['12만'] };
  const cells = [null,null,...Array.from({length:31},(_,i)=>i+1)];
  const bars = [['7월',79],['8월',89],['9월',59],['10월',128],['11월',98],['12월',98]];
  return (
    <div style={{ padding:'16px 0 0' }}>
      <div style={{ padding:'0 20px', fontSize:26, fontWeight:600, color:SF.ink, letterSpacing:'-0.02em' }}>가계부</div>
      <div style={{ padding:'0 20px', marginTop:10, fontSize:11, fontWeight:600, color:SF.ink3, letterSpacing:'0.06em' }}>이번 달 모은 돈</div>
      <div className="num" style={{ padding:'0 20px', marginTop:8, fontSize:34, lineHeight:1.1, fontWeight:800, color:SF.up, letterSpacing:'-0.025em' }}>500,000원</div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, padding:'0 16px', marginTop:16 }}>
        {[['수입','3,850,000원'],['지출','1,116,150원']].map(([l,v]) => (
          <div key={l} style={{ background:SF.bgAlt, borderRadius:14, padding:'12px 16px' }}>
            <div style={{ fontSize:12, color:SF.ink2, fontWeight:500 }}>{l}</div>
            <div className="num" style={{ fontSize:15, color:SF.ink, fontWeight:700, marginTop:3 }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ margin:'14px 16px 0', background:SF.bgAlt, borderRadius:20, padding:'16px 16px 12px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontSize:12, color:SF.ink2, fontWeight:500 }}>올해 모은 돈</span>
          <span className="num" style={{ fontSize:15, color:SF.ink, fontWeight:700 }}>2,800,000원</span>
        </div>
        <div style={{ display:'flex', gap:10, alignItems:'flex-end', height:84, marginTop:4 }}>
          {bars.map(([m,h],i) => (
            <div key={m} style={{ flex:1, textAlign:'center' }}>
              {i===5 && <div style={{ fontSize:11, color:SF.ink2, fontWeight:500, marginBottom:4 }}>50만</div>}
              <div style={{ height:h/2, borderRadius:'6px 6px 2px 2px', background: i===5 ? SF.ink : SF.muted }}/>
            </div>
          ))}
        </div>
        <div style={{ display:'flex', gap:10, marginTop:8 }}>
          {bars.map(([m],i) => <span key={m} style={{ flex:1, textAlign:'center', fontSize:11.5, fontWeight: i===5?600:500, color: i===5?SF.ink:SF.ink3 }}>{m}</span>)}
        </div>
      </div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 24px', marginTop:22, color:SF.ink2 }}>
        <span style={{ display:'flex', transform:'rotate(180deg)' }}><Icon n="chev" size={16}/></span>
        <span style={{ fontSize:14, fontWeight:500 }}>2026년 12월</span>
        <span style={{ display:'flex', color:SF.ink3 }}><Icon n="chev" size={16}/></span>
      </div>
      <div style={{ textAlign:'center', fontSize:11.5, color:SF.ink3, fontWeight:500, marginTop:12 }}>기록한 날 11일</div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', padding:'0 12px', marginTop:8, textAlign:'center' }}>
        {['일','월','화','수','목','금','토'].map((d,i) => <span key={d} style={{ fontSize:12, fontWeight:500, color: i===0?SF.up:i===6?SF.down:SF.ink3, paddingBottom:8 }}>{d}</span>)}
        {cells.map((d,i) => (
          <div key={i} style={{ minHeight:50, paddingTop:6 }}>
            {d && <>
              <div className="num" style={{ fontSize:14, fontWeight: d===26?700:500, opacity: d>26 ? 0.55 : 1, color: d===26?SF.accent:i%7===0?SF.up:i%7===6?SF.down:SF.ink }}>{d}</div>
              {(D[d]||[]).map((v,k) => <div key={k} className="num" style={{ fontSize:11, lineHeight:'15px', fontWeight:500, color:[SF.down,SF.up,SF.ink2][k], marginTop:k?0:3 }}>{v}</div>)}
            </>}
          </div>
        ))}
      </div>
      <div style={{ position:'absolute', right:20, bottom:100, width:56, height:56, borderRadius:999, background:SF.ink, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 8px 18px rgba(31,27,23,.22)' }}><Icon n="plus" size={24}/></div>
    </div>
  );
}

// 다음에 누를 자리. 좌표는 430×860 화면 기준.
const Tap = ({ x, y, w, h, r=16 }) => <span className="fx-tap" style={{ left:x, top:y, width:w, height:h, borderRadius:r }}/>;

function Shot({ name, path, nav, tap, children }){
  return (
    <li className="fx-step">
      <div className="fx-phone" role="img" aria-label={`스냅폴 앱 화면 — ${name}`}>
        <div className="fx-screen" aria-hidden="true">
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 26px 6px', fontSize:14, color:SF.ink, fontWeight:700 }} className="num">
            <span>9:41</span>
            <span style={{ width:24, height:12, border:'1.4px solid currentColor', borderRadius:3, position:'relative', display:'inline-block' }}>
              <span style={{ position:'absolute', inset:'1px 4px 1px 1px', background:'currentColor', borderRadius:1, display:'block' }}/>
            </span>
          </div>
          {children}
          {nav && <Nav active={nav}/>}
          {tap && <Tap {...tap}/>}
        </div>
      </div>
      <p className="fx-cap"><strong>{name}</strong><span>{path}</span></p>
    </li>
  );
}
const Flow = ({ title, linked, children }) => (
  <section className="fx-flow">
    <h3 className="fx-title">{title}</h3>
    <ol className={linked ? 'fx-row fx-linked' : 'fx-row'} tabIndex="0" aria-label={title}>{children}</ol>
  </section>
);

function App(){
  return (
    <div id="flow">
      <Flow title="스크린샷으로 자산 추가" linked>
        <Shot name="홈" path="스크린샷 반영 누르기" nav="home" tap={TAPS.home}><HomeBody/></Shot>
        <Shot name="AI 분석" path="고른 화면을 읽는 중"><ScanBody/></Shot>
        <Shot name="결과 확인" path="고치고 추가하기" tap={TAPS.review}><UploadBody/></Shot>
      </Flow>
      <Flow title="자산과 지출 보기">
        <Shot name="자산 구성" path="홈에서 열기"><AllocBody view="patch"/></Shot>
        <Shot name="자산 추이" path="홈에서 열기"><TrendBody/></Shot>
        <Shot name="가계부" path="하단 탭" nav="ledger"><LedgerBody/></Shot>
      </Flow>
      <Flow title="묻고, 살피고, 관리하기">
        <Shot name="AI 비서" path="홈에서 열기"><ChatBody/></Shot>
        <Shot name="인사이트" path="하단 탭" nav="insight"><DivBody/></Shot>
        <Shot name="설정" path="하단 탭" nav="set"><SettingsBody/></Shot>
      </Flow>
    </div>
  );
}
const TAPS = { home:{ x:15, y:275, w:198, h:70 }, review:{ x:216, y:791, w:198, h:57 } };
