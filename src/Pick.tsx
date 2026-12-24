export function Pick({ name, ask, items, value, onPick }: { name: string; ask: string; items: string[]; value: string; onPick: (v: string) => void }) {
  return (
    <fieldset>
      <legend>{ask}</legend>
      {items.map(i => (
        <label key={i} className="opt">
          <input type="radio" name={name} checked={value === i} onChange={() => onPick(i)} />
          <span>{i}</span>
        </label>
      ))}
    </fieldset>
  )
}
