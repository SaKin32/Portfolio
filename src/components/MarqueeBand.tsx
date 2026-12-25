export default function MarqueeBand() {
  const items = ['Web apps', 'Interactive UI', 'Algorithms', 'Games'];
  const doubled = [...items, ...items];

  return (
    <div className="tape" aria-hidden="true">
      <div>
        {doubled.map((item, i) => (
          <span key={`a-${i}`}>
            {item}
            <i>✦</i>
          </span>
        ))}
      </div>
      <div>
        {doubled.map((item, i) => (
          <span key={`b-${i}`}>
            {item}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
