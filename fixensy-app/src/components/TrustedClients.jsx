import './trustedClients.css'

const CLIENTS = [
  'Airbus', 'Best Buy', 'Dolby', 'Microsoft', 'Nextdoor',
  'Oracle', 'Pinterest', 'Salesforce', 'The Home Depot', 'Adobe', 'Amazon',
]

export default function TrustedClients() {
  const track = [...CLIENTS, ...CLIENTS]
  return (
    <section className="clients">
      <div className="container">
        <p className="clients-label">Trusted by teams building the world's most demanding AI systems</p>
      </div>
      <div className="clients-marquee">
        <div className="clients-track">
          {track.map((name, i) => (
            <span className="clients-logo" key={`${name}-${i}`}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
