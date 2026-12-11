export default function SectionHead({ num, label, title, intro }) {
  return (
    <div className="shead reveal">
      <p className="eyebrow">
        <span>{num}</span> {label}
      </p>
      <h2>{title}</h2>
      {intro && <p className="shead__intro">{intro}</p>}
    </div>
  )
}
