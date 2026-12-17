import "./Columns.css";

const columnsData = [
  {
    id: 1,
    title: "20+ Years Experience",
    description:
      "Long-standing expertise delivering reliable hosting solutions with high uptime and dedicated support.",
    buttonText: "Get Started",
    link: "#experience",
    variantClass: "column-box-orange",
  },
  {
    id: 2,
    title: "Who We Are",
    description:
      "A team focused on fast performance, strong security, and simple tools that help websites grow.",
    buttonText: "Get Started",
    link: "#about",
    variantClass: "column-box-blue",
  },
];

function ColumnItem({ title, description, buttonText, link, variantClass }) {
  return (
    <div className={`column-box ${variantClass}`}>
      <h2 className="column-title">{title}</h2>
      <p className="column-text">{description}</p>
      <a href={link} className="column-btn">
        {buttonText}
      </a>
    </div>
  );
}

export default function ColumnsSection() {
  return (
    <section className="columns-section">
      {columnsData.map((col) => (
        <ColumnItem
          key={col.id}
          title={col.title}
          description={col.description}
          buttonText={col.buttonText}
          link={col.link}
          variantClass={col.variantClass}
        />
      ))}
    </section>
  );
}