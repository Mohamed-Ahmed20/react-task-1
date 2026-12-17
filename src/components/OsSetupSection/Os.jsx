import "./Os.css";

const osList = [
  { name: "Debian", icon: "logos:debian" },
  { name: "Ubuntu", icon: "logos:ubuntu" },
  { name: "CentOS", icon: "logos:centos-icon" },
  { name: "Red Hat", icon: "logos:redhat-icon" },
  { name: "AlmaLinux", icon: "simple-icons:almalinux", color: "#0f4266" },
  { name: "Fedora", icon: "logos:fedora" },
];

export default function OsSetupSection() {
  return (
    <section className="os-setup-section">
      <div className="os-setup-container">
        <div className="os-setup-header">
          <h2>Free OS Setup for Dedicated Servers</h2>
          <p>
            Need a Custom OS? Duis aute irure dolor in reprehenderit in
            voluptate velit esse cillum dolore eu fugiat.
          </p>
        </div>

        <div className="os-setup-grid">
          {osList.map((os) => (
            <div className="os-item" key={os.name}>
              <span className="os-name">{os.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}