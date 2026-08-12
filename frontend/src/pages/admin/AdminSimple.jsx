export default function AdminSimple({ title, items }) {
  return (
    <section className="dash-card">
      <h3>{title}</h3>
      {items.map((item) => (
        <article className="item-row" key={item}>
          <h4>{item}</h4>
        </article>
      ))}
    </section>
  );
}
