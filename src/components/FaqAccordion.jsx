export default function FaqAccordion({ faqs }) {
  return (
    <div className="accordion">
      {faqs.map((item) => (
        <article key={item.q} className="acc-item open">
          <div className="acc-trigger" style={{ cursor: 'default' }}>
            <h3 className="acc-title" style={{ margin: 0 }}>
              {item.q}
            </h3>
          </div>
          <div className="acc-body">
            <p className="acc-summary mb-0">{item.a}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
