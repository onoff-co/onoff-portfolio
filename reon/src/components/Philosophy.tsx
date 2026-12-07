import { useState } from 'react'
import { asset } from '../asset'
import { useMediaQuery } from '../motion'

const principles = [
  ['Seed', '씨앗에서 시작합니다', '성분의 이름보다 근원을 먼저 봅니다. 자연이 오래 검증해 온 씨앗과 잎만을 고릅니다.', 'phil_seed.jpg', '이끼 위에서 싹을 틔운 율무 씨앗'],
  ['Balance', '균형을 지킵니다', '과한 기능 대신 피부가 스스로 균형을 찾도록, 꼭 필요한 만큼만 담습니다.', 'phil_balance.jpg', '잔잔한 물 위의 어성초 잎'],
  ['Clarity', '투명하게 말합니다', '무엇을 넣고 무엇을 뺐는지, 모든 성분을 숨김없이 공개합니다.', 'phil_clarity.jpg', '빛을 머금은 투명한 물방울'],
] as const

export function Philosophy() {
  const [active, setActive] = useState(0)
  const stacked = useMediaQuery('(max-width: 900px)')

  return (
    <section className="phil" id="philosophy" tabIndex={-1}>
      <div className="wrap">
        <div className="ph-top rv">
          <div><div className="caps eyebrow">Philosophy</div><h2 className="ph-h">덜어낼수록<br /><em>선명해지는</em> 것들.</h2></div>
          <div className="ph-side">
            <p>르온은 더하는 대신 덜어내는 쪽을 택했습니다. 씨앗, 균형, 투명함. 세 가지 약속만 남겼습니다.</p>
            <div className="badge" aria-hidden="true">
              <svg viewBox="0 0 200 200"><defs><path id="ring" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs><text><textPath href="#ring">Seed · Balance · Clarity · Within · </textPath></text></svg>
              <img src={asset('reon_symbol_ivory-honey.svg')} alt="" />
            </div>
          </div>
        </div>
        <div className="ph-panels rv">
          {principles.map(([name, heading, description, image, alt], index) => {
            const expanded = stacked || active === index
            const details = `philosophy-details-${index}`
            const title = <><span className="caps pn-no">0{index + 1}</span>{name}</>
            return (
              <article className={`pn${expanded ? ' on' : ''}`} key={name}>
                <img src={asset(image)} alt={alt} loading="lazy" />
                <div className="pn-in">
                  <h3>{stacked ? title : (
                    <button type="button" className="ph-toggle" aria-expanded={expanded} aria-controls={details}
                      onClick={() => setActive(index)}>{title}</button>
                  )}</h3>
                  <div id={details} className="pn-body" aria-hidden={!expanded}>
                    <div><div className="ko">{heading}</div><p>{description}</p></div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
