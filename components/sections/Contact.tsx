import { FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { profile } from "@/content/profile";

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-background text-foreground">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            For professional enquiries, contact me by email.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div className="professional-card min-w-0 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold mb-8">Contact details</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <FaEnvelope className="text-primary-foreground text-xl" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="break-all text-muted-foreground hover:text-primary transition-colors"
                  >
                    {profile.contact.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <FaMapMarkerAlt className="text-primary-foreground text-xl" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-semibold">Location</h4>
                  <span className="text-muted-foreground">{profile.contact.location}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="professional-card min-w-0 p-8 rounded-lg flex flex-col justify-center">
            <h3 className="text-2xl font-semibold mb-4">Professional enquiries</h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Reach out by email to discuss technology, data, education, or digital transformation.
            </p>
            <a
              href={`mailto:${profile.contact.email}`}
              className="btn-primary text-primary-foreground font-semibold py-3 px-6 rounded-lg inline-flex items-center justify-center gap-2"
            >
              <FaEnvelope aria-hidden="true" />
              Email me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
