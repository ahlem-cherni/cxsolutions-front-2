import IconBox from "components/reuseable/IconBox";

export default function Contact3() {
  const technologies = [
    {
      category: "Web",
      techs: ["Java", ".NET", "Angular", "React", "Node.js"],
      icon: "uil-desktop"
    },
    {
      category: "Mobile",
      techs: ["iOS", "Android", "Flutter", "React Native"],
      icon: "uil-mobile-android-alt"
    },
    {
      category: "Cloud & DevOps",
      techs: ["AWS", "Azure", "Docker", "Kubernetes"],
      icon: "uil-cloud"
    },
    {
      category: "Données & IA",
      techs: ["SQL", "NoSQL", "Python", "Machine Learning"],
      icon: "uil-server"
    }
  ];

  return (
    <div className="row gy-10">
      <div className="col-12 text-center mb-10">
        <h2 className="display-4 mb-3">Technologies</h2>
        <p className="lead fs-lg px-lg-10">
          Nous maîtrisons un large éventail de technologies modernes pour répondre à tous vos besoins de développement. Prend logique de start up.
        </p>
      </div>

      <div className="col-12">
        <div className="row gx-md-8 gy-8">
          {technologies.map((tech, index) => (
            <div key={index} className="col-md-6 col-lg-3">
              <div className="card shadow-lg h-100">
                <div className="card-body p-6">
                  <div className="d-flex align-items-center mb-4">
                    <IconBox
                      icon={tech.icon}
                      className="icon btn btn-circle btn-lg btn-soft-primary pe-none me-3"
                    />
                    <h4 className="mb-0">{tech.category}</h4>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    {tech.techs.map((item, idx) => (
                      <span
                        key={idx}
                        className="badge bg-soft-primary text-primary rounded-pill px-3 py-2"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
