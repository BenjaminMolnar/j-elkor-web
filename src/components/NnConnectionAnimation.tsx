function NnConnectionAnimation() {
  return (
    <div className="mx-auto mb-12 flex justify-center">
      <svg
        viewBox="-50 0 660 210"
        className="h-44 w-full max-w-2xl md:h-52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* zem */}
        <line x1="0" y1="140" x2="580" y2="140" stroke="black" strokeWidth="1.5" strokeDasharray="4 4" />
        {[70, 100, 130, 160, 190, 220].map((x) => (
          <line key={x} x1={x} y1="142" x2={x - 6} y2="152" stroke="black" strokeWidth="1" />
        ))}
        {[325, 355, 385, 415].map((x) => (
          <line key={x} x1={x} y1="142" x2={x - 6} y2="152" stroke="black" strokeWidth="1" />
        ))}

        {/* stĺp (základňa na spoločnej rovine y = 140) */}
        <line x1="40" y1="140" x2="40" y2="20" className="nn-wire" />
        <line x1="14" y1="20" x2="66" y2="20" className="nn-wire" strokeWidth="2.5" />
        <line x1="40" y1="34" x2="14" y2="20" className="nn-wire" strokeWidth="1.5" />
        <line x1="40" y1="34" x2="66" y2="20" className="nn-wire" strokeWidth="1.5" />
        <line x1="14" y1="20" x2="14" y2="11" className="nn-wire" strokeWidth="1.5" />
        <line x1="66" y1="20" x2="66" y2="11" className="nn-wire" strokeWidth="1.5" />
        <circle cx="14" cy="9" r="2" className="nn-wire" strokeWidth="1.5" />
        <circle cx="66" cy="9" r="2" className="nn-wire" strokeWidth="1.5" />

        {/* vedenie: stĺp -> ER, klesá pod zem a znova vystupuje do rozvádzača */}
        <path d="M40 125 L40 158 L265 158 L265 125" className="nn-wire" />
        <path d="M40 125 L40 158 L265 158 L265 125" className="nn-flow nn-flow-a" />

        {/* elektromerový rozvádzač (ER) — základňa tiež na y = 140 */}
        <rect x="265" y="80" width="42" height="60" rx="4" className="nn-wire" />
        <rect x="265" y="80" width="42" height="10" rx="2" className="nn-wire" strokeWidth="2" />
        <line x1="286" y1="98" x2="286" y2="130" className="nn-wire" strokeWidth="2" />
        <circle cx="297" cy="118" r="2.5" className="nn-wire" strokeWidth="2" />

        {/* vedenie: ER -> dom, opäť klesá pod zem a vystupuje pri múre domu */}
        <path d="M307 125 L307 158 L454 158 L454 125" className="nn-wire" />
        <path d="M307 125 L307 158 L454 158 L454 125" className="nn-flow nn-flow-b" />

        {/* dom (výrazne väčší než ER, múr na spoločnej rovine y = 140) */}
        <rect x="454" y="68" width="90" height="72" className="nn-wire" />
        <path d="M454 68 L499 28 L544 68" className="nn-wire" strokeLinejoin="round" />
        <rect x="474" y="103" width="18" height="37" className="nn-wire" strokeWidth="2" />
        <rect x="512" y="83" width="16" height="16" className="nn-wire" strokeWidth="2" />

        {/* popisky */}
        <text x="40" y="195" textAnchor="middle" className="fill-black font-sans text-[11px] font-semibold">
          Distribučná sieť
        </text>
        <text x="286" y="195" textAnchor="middle" className="fill-black font-sans text-[11px] font-semibold">
          Elektromerový rozvádzač
        </text>
        <text x="499" y="195" textAnchor="middle" className="fill-black font-sans text-[11px] font-semibold">
          Dom
        </text>
      </svg>
    </div>
  )
}

export default NnConnectionAnimation
