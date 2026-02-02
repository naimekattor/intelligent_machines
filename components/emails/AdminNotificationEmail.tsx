interface AdminNotificationProps {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  timestamp: string;
}

export const AdminNotificationEmail: React.FC<AdminNotificationProps> = ({
  name,
  email,
  company,
  subject,
  message,
  timestamp,
}) => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <div style={{ textAlign: 'center', padding: '20px 0', backgroundColor: '#dc2626', color: '#fff' }}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>🚨 New Contact Form Submission</h1>
      </div>

      <div style={{ padding: '30px', backgroundColor: '#f9f9f9' }}>
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #ddd' }}>
          <h3 style={{ color: '#333', marginTop: '0' }}>👤 Client Information</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              <tr>
                <td style={{ padding: '8px 0', borderBottom: '1px solid #eee', color: '#555' }}><strong>Name:</strong></td>
                <td style={{ padding: '8px 0', borderBottom: '1px solid #eee', color: '#333' }}>{name}</td>
              </tr>
              <tr>
                <td style={{ padding: '8px 0', borderBottom: '1px solid #eee', color: '#555' }}><strong>Email:</strong></td>
                <td style={{ padding: '8px 0', borderBottom: '1px solid #eee', color: '#0070f3' }}>{email}</td>
              </tr>
              <tr>
                <td style={{ padding: '8px 0', borderBottom: '1px solid #eee', color: '#555' }}><strong>Subject:</strong></td>
                <td style={{ padding: '8px 0', borderBottom: '1px solid #eee', color: '#333' }}>{subject}</td>
              </tr>
              <tr>
                <td style={{ padding: '8px 0', color: '#555' }}><strong>Submitted:</strong></td>
                <td style={{ padding: '8px 0', color: '#333' }}>{timestamp}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
          <h3 style={{ color: '#333', marginTop: '0' }}>📄 Project Details</h3>
          <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '4px', marginTop: '10px' }}>
            <p style={{ margin: '0', whiteSpace: 'pre-wrap', lineHeight: '1.6', color: '#333' }}>{message}</p>
          </div>
        </div>

        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <a href={`mailto:${email}?subject=Re: ${subject}`} style={{
            backgroundColor: '#0070f3',
            color: 'white',
            padding: '12px 30px',
            textDecoration: 'none',
            borderRadius: '6px',
            display: 'inline-block',
            fontWeight: 'bold'
          }}>
            ✉️ Reply to Client
          </a>
        </div>
      </div>
    </div>
  );
};