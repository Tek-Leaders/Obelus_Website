import NetworkBackground from '../components/common/NetworkBackground';
import WebinarHero from '../components/webinar/WebinarHero';
import WebinarForm from '../components/webinar/WebinarForm';
import Seo from '../components/seo/Seo';
import '../styles/request-demo.css';
import '../styles/webinar-register.css';

export default function WebinarRegister() {
  return (
    <div className="rd-page">
      <Seo
        title="Register: AI Guard Live Demonstration"
        description="Register for the OBELUS AI Guard live demonstration: discover Shadow AI, prevent data leakage across AI tools, and keep enterprise AI usage auditable and compliant."
        path="/register-ai-guard-demo"
      />
      <section className="rd-section">
        <NetworkBackground
          className="rd-network-bg"
          dotColor="rgba(110, 165, 255, 1)"
          glowColor="rgba(110, 165, 255, 0.95)"
          lineColor="rgba(110, 165, 255, 0.45)"
          orbColor="rgba(110, 165, 255, 0)"
        />
        <div className="rd-container rd-grid">
          <WebinarHero />
          <WebinarForm />
        </div>
      </section>
    </div>
  );
}
