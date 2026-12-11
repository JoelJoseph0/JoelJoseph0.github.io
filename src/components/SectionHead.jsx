export default function SectionHead({ num, label, title, intro }) {
  return (
    <div className="shead reveal">
      <p className="eyebrow">
        <span>{num}</span> {label}
      </p>
      <h2 aria-label={title}>
        {title.split(' ').map((w, i) => (
          <span key={i} aria-hidden="true">
            <span className="w">
              <span style={{ '--i': i }}>{w}</span>
            </span>{' '}
          </span>
        ))}
      </h2>
      {intro && <p className="shead__intro">{intro}</p>}
    </div>
  )
}
