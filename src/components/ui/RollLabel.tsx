/**
 * A button or link label that rolls up to a copy of itself when the button is hovered (fine pointers only).
 * The parent needs the `roll-host` class. Styles: .roll in index.css.
 */
export function RollLabel({ children }: { children: string }) {
  return (
    <span className="roll" data-text={children}>
      <span className="roll__text">{children}</span>
    </span>
  )
}
