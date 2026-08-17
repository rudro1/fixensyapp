import './globalReach.css'

const CAPACITY = [
  { type: 'LiDAR', value: '8', unit: 'H / Day' },
  { type: 'Image', value: '10', unit: 'H / Day' },
  { type: 'Video', value: '6', unit: 'H / Day' },
  { type: 'Text', value: '12', unit: 'Files / Day' },
  { type: 'Audio', value: '5', unit: 'H / Day' },
]

const REGIONS = [
  'North America', 'Latin America', 'Western Europe', 'Eastern Europe',
  'Middle East', 'South Asia', 'Southeast Asia', 'East Asia', 'Sub-Saharan Africa', 'Oceania',
]

const IMPACT = [
  { value: '99%', label: 'Accuracy', desc: 'Industry-leading precision in data processing and AI model performance.' },
  { value: '40+', label: 'Languages', desc: 'Seamlessly processing content across regions with real cultural nuance.' },
  { value: '100%', label: 'Ethically Sourced', desc: 'Fully compliant, fair-trade data sourcing for responsible AI development.' },
]

export default function GlobalReach() {
  return (
    <section id="reach" className="section reach">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Data annotation, at scale</span>
          <h2>Expert annotation teams across 50+ regions</h2>
          <p>A distributed, vertically specialized workforce means your data never waits in a queue.</p>
        </div>

        <div className="reach-grid">
          <div className="reach-map reveal">
            <div className="reach-map-grid">
              {REGIONS.map((r) => (
                <span className="reach-pin" key={r}>
                  <span className="reach-pin-dot" />
                  {r}
                </span>
              ))}
            </div>
          </div>

          <div className="reach-table reveal reveal-delay-1">
            <p className="reach-table-title">Daily max capacity — per annotator</p>
            <table>
              <tbody>
                {CAPACITY.map((c) => (
                  <tr key={c.type}>
                    <td className="reach-table-type">{c.type}</td>
                    <td className="reach-table-bar">
                      <span style={{ width: `${(Number(c.value) / 12) * 100}%` }} />
                    </td>
                    <td className="reach-table-value">{c.value} <small>{c.unit}</small></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="reach-table-note">
              Actual throughput is determined by the complexity of your data and annotation specifications.
            </p>
          </div>
        </div>

        <div className="reach-impact">
          {IMPACT.map((item, i) => (
            <div className={`reach-impact-item reveal reveal-delay-${i + 1}`} key={item.label}>
              <strong>{item.value}</strong>
              <span className="reach-impact-label">{item.label}</span>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
