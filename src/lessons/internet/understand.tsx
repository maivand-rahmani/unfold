/** The technical explanation, kept apart from the model so it can be translated. */
const diagram = `browser ── name? ──▶ resolver
browser ◀─ address ─ resolver
browser ══ TCP + TLS ══ server
browser ── GET ──▶ server
browser ◀─ 200 OK ── server`;

const code = `const url = new URL("https://example.com:443/rooms/atlas?lang=en");
console.log(url.hostname); // → example.com
console.log(url.pathname); // → /rooms/atlas
console.log(url.search); // → ?lang=en`;

export function Understand() {
  return (
    <>
      <section>
        <h2>Layers, each with one job</h2>
        <p><strong>DNS</strong> turns a name into an address. <strong>IP</strong> carries packets toward that address. <strong>TCP</strong> makes them an ordered, reliable stream. <strong>TLS</strong> encrypts it and checks who the server is. <strong>HTTP</strong> says what is wanted.</p>
        <p>HTTP/3 replaces TCP with QUIC, which runs over UDP and builds in encryption. A browser may reuse an open connection or a cached address and skip the early steps.</p>
      </section>
      <figure>
        <pre role="img" aria-label="Name lookup, connection, request and response">{diagram}</pre>
        <figcaption>A first visit over HTTPS with HTTP/2.</figcaption>
      </figure>
      <section>
        <h2>What a request says</h2>
        <p>Before HTTP/2 the messages were readable text. A request names a method, a path and headers, such as <code>GET / HTTP/1.1</code> followed by <code>Host: developer.mozilla.org</code>. The response starts with a status such as <code>200 OK</code> or <code>404 Not Found</code>, then headers, then the body. HTTP/2 carries the same meaning in binary frames.</p>
      </section>
      <section>
        <h2>Taking an address apart</h2>
        <pre tabIndex={0}><code>{code}</code></pre>
        <p>The hostname goes to DNS. The path and query go to the server inside the request.</p>
      </section>
      <section>
        <h2>What this model leaves out</h2>
        <p>Routing between networks, lost packets, caches along the way and the many requests that build one page are not shown.</p>
      </section>
      <section>
        <h2>Sources</h2>
        <ul>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview">MDN: an overview of HTTP ↗</a></li>
        </ul>
      </section>
    </>
  );
}
