import "./CustomerOpinions.css";

const testimonials = [
  {
    id: 1,
    name: "Stella Larson",
    text: "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl.",
    showPrev: true,
    showNext: false,
  },
  {
    id: 2,
    name: "Nick Jhonson",
    text: "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl.",
    showPrev: false,
    showNext: false,
  },
  {
    id: 3,
    name: "Scott Smith",
    text: "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl.",
    showPrev: false,
    showNext: true,
  },
];

export default function CustomerOpinions() {
  return (
    <section className="customer-opinions-section">
      <div className="customer-opinions-wrapper">
        <div className="customer-opinions-container">
          <h2 className="customer-opinions-title">What People Say?</h2>

          <div className="customer-opinions-grid">
            {testimonials.map((item) => (
              <div className="opinion-card" key={item.id}>
                

                <p className="opinion-text">{item.text}</p>
                <span className="opinion-author">{item.name}</span>

               
              </div>
            ))}
          </div>
        </div>

     
      </div>
    </section>
  );
}