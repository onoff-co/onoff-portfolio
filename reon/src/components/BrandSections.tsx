import { asset } from '../asset'

export function Ingredients() {
  return (
    <section className="cine" id="ingredients" aria-labelledby="ingredients-title" tabIndex={-1}>
      <h2 className="visually-hidden" id="ingredients-title">주요 성분</h2>
      <div className="scene">
        <img src={asset("ing_yulmu.jpg")} alt="율무 씨앗" loading="lazy" />
        <div className="curtain" aria-hidden="true"></div>
        <div className="scene-txt"><div className="wrap"><h3 className="name">율무</h3><div className="latin">Coix Lacryma-Jobi Seed</div><p>예로부터 맑은 피부를 위해 쓰여 온 곡물. 르온은 국내산 율무를 저온으로 추출해 씨앗 속 영양을 그대로 담았습니다. 거칠어진 결을 고르고, 피부에 편안한 균형을 더합니다.</p></div></div>
      </div>
      <div className="scene">
        <img src={asset("ing_houttuynia.jpg")} alt="어성초 잎" loading="lazy" />
        <div className="curtain" aria-hidden="true"></div>
        <div className="scene-txt"><div className="wrap"><h3 className="name">어성초</h3><div className="latin">Houttuynia Cordata</div><p>하트 모양의 잎을 가진 진정 식물. 열감과 자극으로 지친 피부를 차분하게 가라앉히고, 피부 스스로 회복할 시간을 벌어 줍니다.</p></div></div>
      </div>
      <div className="wrap tex-row rv">
        <figure><img src={asset("tex_cream.jpg")} alt="크림 텍스처" loading="lazy" /></figure>
        <figure><img src={asset("hand.jpg")} alt="손등 위 세럼" loading="lazy" /></figure>
        <figure><img src={asset("tex_serum.jpg")} alt="세럼 텍스처" loading="lazy" /></figure>
      </div>
    </section>
  )
}

export function BrandStory() {
  return (
    <section className="sec story" id="story" tabIndex={-1}>
      <div className="wrap grid">
        <figure className="rv"><img src={asset("story.jpg")} alt="역광 속 씨앗 머리" loading="lazy" /></figure>
        <div className="rv">
          <div className="caps eyebrow">Brand Story</div>
          <h2 className="h2">모든 생기는<br />씨앗 안에서 시작됩니다.</h2>
          <p className="lead">작은 씨앗은 스스로 깨어날 때를 압니다. 르온(REON)은 피부도 같다고 믿습니다. 덧입히는 대신, 피부가 원래 가진 힘을 다시 깨우는 것. 율무와 어성초, 자연이 오래 품어 온 씨앗과 잎에서 그 시작을 찾았습니다.</p>
          <p className="lead follow-up">르온이라는 이름은 '다시(Re)'와 '켜다(On)'에서 왔습니다. 하루의 끝, 지친 피부가 다시 켜지는 순간을 위해.</p>
        </div>
      </div>
    </section>
  )
}

export function BrandSymbol() {
  return (
    <section className="sec symbol" id="symbol">
      <div className="wrap grid">
        <div className="rv">
          <div className="caps eyebrow">The Symbol</div>
          <h2 className="h2">O 안에 놓인<br />한 알의 씨앗.</h2>
          <p className="lead">르온의 심볼은 피부를 닮은 둥근 O와 그 안에서 막 움트는 씨앗으로 이루어져 있습니다. 바깥이 아닌 안에서부터 시작되는 깨어남, 르온이 지키고 싶은 단 하나의 태도입니다.</p>
          <dl><dt className="caps">Circle</dt><dd>피부, 그리고 하루의 순환</dd><dt className="caps">Seed</dt><dd>스스로 깨어나는 본연의 생기</dd><dt className="caps">Within</dt><dd>안에서 밖으로 번지는 맑음</dd></dl>
        </div>
        <div className="mark rv"><img src={asset("reon_symbol_ivory-honey.svg")} alt="르온 심볼" /></div>
      </div>
    </section>
  )
}

export function Journal() {
  return (
    <section className="sec journal" id="journal" tabIndex={-1}>
      <div className="wrap">
        <div className="head rv"><div><div className="caps eyebrow">Journal</div><h2 className="h2">르온의 하루를 기록합니다.</h2></div><span className="caps journal-handle">@reon.official</span></div>
        <div className="feed rv">
          <img src={asset("feed1.jpg")} alt="" loading="lazy" /><img src={asset("feed3.jpg")} alt="" loading="lazy" /><img src={asset("feed5.jpg")} alt="" loading="lazy" /><img src={asset("feed2.jpg")} alt="" loading="lazy" /><img src={asset("feed4.jpg")} alt="" loading="lazy" /><img src={asset("feed6.jpg")} alt="" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="grid">
          <div><img className="wm" src={asset("reon_wordmark_ivory-honey.svg")} alt="REON" /><p className="en footer-line">Awakening starts within.</p></div>
          <div><h2 className="caps">Brand</h2><ul><li><a href="#story">Story</a></li><li><a href="#philosophy">Philosophy</a></li><li><a href="#symbol">Symbol</a></li></ul></div>
          <div><h2 className="caps">Products</h2><ul><li>Cleansing Foam</li><li>Essential Toner</li><li>Recovery Serum</li><li>Repair Cream</li></ul></div>
          <div><h2 className="caps">Contact</h2><ul><li><a href="mailto:hello@reon.kr">hello@reon.kr</a></li><li>Instagram</li></ul></div>
        </div>
        <div className="copy"><span>© 2026 REON. All rights reserved.</span><span>르온 · 주식회사 르온코스메틱 · 서울특별시 성동구</span></div>
      </div>
    </footer>
  )
}
