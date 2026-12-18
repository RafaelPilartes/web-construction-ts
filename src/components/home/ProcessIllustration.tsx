/**
 * One drawing per stage of the process, on a 240 × 160 sheet, in the line style of the logo. Strokes marked
 * `data-draw` are drawn in (stroke-dashoffset) when their step lights up; fills marked `data-pop` appear after.
 * See .process-art in index.css.
 */
export function ProcessIllustration({ step }: { step: number }) {
  const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', pathLength: 1, 'data-draw': '' } as const
  const thin = { ...line, strokeWidth: 1.2 } as const
  return (
    <svg viewBox="0 0 240 160" className="process-art h-auto w-full" aria-hidden="true">
      {/* Ground line, common to every sheet. */}
      <path {...thin} d="M8 140h224" opacity="0.5" />

      {step === 0 && (
        <>
          {/* The talk: two speech bubbles over the plot, a stake already in the ground. */}
          <path {...line} d="M30 30h74a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8H58l-14 12V72H30a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8Z" />
          <path {...line} d="M132 52h70a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8h-12v12l-14-12h-44a8 8 0 0 1-8-8V60a8 8 0 0 1 8-8Z" />
          <path {...thin} d="M36 46h52M36 56h36M138 66h52M138 76h30" />
          <path {...thin} d="M40 140l30-18h110l26 18" />
          <path {...line} d="M188 140v-26" />
          <path data-pop d="M184 112h8l-4-8Z" fill="var(--color-laterite)" />
          <circle data-pop cx="214" cy="26" r="9" fill="var(--color-luz)" />
        </>
      )}

      {step === 1 && (
        <>
          {/* The design: a drawing sheet with the house elevation, a set square and the title block. */}
          <path {...line} d="M24 18h150v116H24z" />
          <path {...thin} d="M134 112h40M134 112v22M150 112v22" />
          <path {...line} d="M50 106V70l30-20 30 20v36ZM40 106h80" />
          <path {...thin} d="M64 106V86h14v20M88 80h12v10H88z" />
          <path {...thin} d="M40 118h80M40 114v8M120 114v8" />
          <path {...line} d="M190 40v94h-44Z" />
          <path data-pop d="M195 30l20 20-6 6-20-20Z" fill="var(--color-laterite)" />
          <path data-pop d="M64 92h14v6H64z" fill="var(--color-luz)" />
        </>
      )}

      {step === 2 && (
        <>
          {/* The fixed quote: a priced bill with a total line and a round stamp. */}
          <path {...line} d="M54 14h96l18 18v108H54z" />
          <path {...thin} d="M150 14v18h18" />
          <path {...thin} d="M68 46h40M128 46h26M68 60h52M128 60h26M68 74h34M128 74h26M68 88h46M128 88h26" />
          <path {...line} d="M68 106h86" />
          <path {...line} d="M68 118h30M126 118h28" />
          <circle {...line} cx="170" cy="112" r="22" stroke="var(--color-laterite)" />
          <path {...line} d="m160 112 7 7 13-14" stroke="var(--color-laterite)" />
          <path data-pop d="M126 114h28v8h-28z" fill="var(--color-luz)" />
        </>
      )}

      {step === 3 && (
        <>
          {/* The build: a tower crane lowering a beam onto walls going up course by course. */}
          <path {...line} d="M40 140V26M30 140h20M40 26h150M40 26l20-14v14M60 12l40 14" />
          <path {...thin} d="M40 46l12-20M40 70l12-24M40 94l12-24M40 118l12-24" />
          <path {...thin} d="M152 26v40" />
          <path data-pop d="M128 66h48v8h-48z" fill="var(--color-laterite)" />
          <path {...line} d="M100 140v-46h96v46" />
          <path {...thin} d="M100 128h96M100 116h96M100 104h96M124 140v-12M148 140v-12M172 140v-12M112 128v-12M136 128v-12M160 128v-12M184 128v-12M124 116v-12M148 116v-12M172 116v-12" />
          <circle data-pop cx="214" cy="30" r="8" fill="var(--color-luz)" />
        </>
      )}

      {step === 4 && (
        <>
          {/* Keys in hand: the doorway of the logo, the light falling through, the key by the threshold. */}
          <path {...line} d="M92 134V30h56v104M106 134V44h28v90" />
          <path data-pop d="M106 92l28-16v58h-28Z" fill="var(--color-luz)" />
          <path data-pop d="M78 136h84v8H78z" fill="var(--color-laterite)" />
          <circle {...line} cx="186" cy="80" r="11" />
          <path {...line} d="M186 91v34M186 108h9M186 118h7" />
          <path {...thin} d="M32 134V96l22-14 22 14v38" />
          <path {...thin} d="M200 30l6-6M212 40h8M196 22v-8" stroke="var(--color-laterite)" />
        </>
      )}
    </svg>
  )
}
