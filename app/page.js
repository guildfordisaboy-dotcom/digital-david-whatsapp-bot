export default function Home() {
  return (
    <main style={{ maxWidth: 620, margin: "40px auto", background: "white", padding: 28, borderRadius: 18 }}>
      <h1>Digital David</h1>
      <p><strong>WhatsApp bot starter</strong></p>
      <p>This project receives WhatsApp Cloud API webhook events and sends a simple automated reply to incoming text messages.</p>
      <p>Webhook endpoint: <code>/api/webhook</code></p>
      <p>Health check: <code>/api/webhook</code> (GET without verification parameters returns a status message).</p>
      <p>Next step: configure the Meta webhook and environment variables using the README.</p>
    </main>
  );
}
