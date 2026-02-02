interface AutoReplyEmailProps {
  name: string;
  company: string;
  subject: string;
  requirements: string;
}

export const AutoReplyEmail: React.FC<AutoReplyEmailProps> = ({
  name,
  company,
  subject,
  requirements,
}) => {
  const currentYear = new Date().getFullYear();
  
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', padding: '20px 0', backgroundColor: '#000', color: '#fff' }}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>🤖 Intelligent Machines</h1>
        <p style={{ margin: '5px 0 0 0', opacity: 0.8 }}>AI & Automation Solutions</p>
      </div>

      {/* Main Content */}
      <div style={{ padding: '30px', backgroundColor: '#f9f9f9' }}>
        <h2 style={{ color: '#333', marginBottom: '20px' }}>Thank You, {name}!</h2>
        
        <p style={{ lineHeight: '1.6', color: '#555' }}>
          We've received your inquiry about <strong>{subject}</strong> and our team is already reviewing your requirements.
        </p>
        
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', margin: '20px 0', border: '1px solid #ddd' }}>
          <h3 style={{ color: '#333', marginTop: '0' }}>📋 Your Project Summary</h3>
          <p style={{ margin: '10px 0', color: '#555' }}>
            <strong>Subject:</strong> {subject}<br/>
            <strong>Requirements:</strong> {requirements}
          </p>
        </div>

        <p style={{ lineHeight: '1.6', color: '#555' }}>
          Our expert team will analyze your needs and get back to you within <strong>24 hours</strong> with:
        </p>
        
        <ul style={{ lineHeight: '1.6', color: '#555', paddingLeft: '20px' }}>
          <li>Initial project assessment</li>
          <li>Proposed solution architecture</li>
          <li>Timeline estimate</li>
          <li>Customized pricing</li>
          <li>Next steps for collaboration</li>
        </ul>

        <div style={{ backgroundColor: '#e8f4fc', padding: '20px', borderRadius: '8px', margin: '20px 0', borderLeft: '4px solid #0070f3' }}>
          <h4 style={{ color: '#333', marginTop: '0' }}>📞 Need Immediate Assistance?</h4>
          <p style={{ margin: '10px 0', color: '#555' }}>
            Call us at: <strong>+1 (555) 123-4567</strong><br/>
            Or schedule a consultation: <a href="https://calendly.com/your-link" style={{ color: '#0070f3' }}>Book a Call</a>
          </p>
        </div>
      </div>

      {/* Footer */}
      <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f0f0f0', color: '#666', fontSize: '14px' }}>
        <p style={{ margin: '0 0 10px 0' }}>
          <strong>Intelligent Machines LLC</strong><br/>
          123 Tech Street, Silicon Valley, CA<br/>
          <a href="mailto:contact@intelligentmachines.com" style={{ color: '#666' }}>contact@intelligentmachines.com</a> | 
          <a href="https://intelligentmachines.com" style={{ color: '#666', marginLeft: '10px' }}>Website</a>
        </p>
        <p style={{ margin: '10px 0', fontSize: '12px', opacity: 0.7 }}>
          This email was automatically generated in response to your inquiry.
          <br/>© {currentYear} Intelligent Machines. All rights reserved.
        </p>
      </div>
    </div>
  );
};