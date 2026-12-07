import { profile } from "@/content/profile";

const About = () => {
  return (
    <section id="about" className="section-padding bg-surface text-foreground">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold mb-6">{profile.headline}</h3>
            {profile.biography.map((paragraph) => (
              <p key={paragraph} className="text-muted-foreground mb-6 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="professional-card p-8 rounded-lg">
            <h3 className="text-2xl font-semibold mb-6">Core professional domains</h3>
            <ul className="grid sm:grid-cols-2 gap-4">
              {profile.focusAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-lg border border-border bg-card px-4 py-3 text-card-foreground"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
