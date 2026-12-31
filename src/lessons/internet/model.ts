import {
  choices,
  scene,
  type Exhibition,
} from "../../shared/exhibition-model.ts";

export const exhibit: Exhibition = {
  visual: "network",
  controls: [
    choices("DNS cache", 0, ["Cold", "Warm"]),
    choices("HTTP response", 0, ["200 OK", "404 Not Found"]),
  ],
  frames([cached, response]) {
    const status = response ? "404 Not Found" : "200 OK";
    const nodes: [string, string][] = [
      ["Client", "Browser"],
      ["Resolver", "DNS"],
      ["Destination", "Web server"],
    ];
    return [
      scene(
        "Interpret the URL",
        "The browser identifies the hostname and requested path.",
        nodes,
        [0],
      ),
      scene(
        "Resolve the address",
        cached
          ? "A cached DNS answer returns an address without a new DNS exchange."
          : "The browser asks its resolver, which may query other DNS servers before returning an address.",
        nodes,
        cached ? [0] : [0, 1],
      ),
      scene(
        "Establish HTTPS",
        "For this HTTP/2 example, establish TCP, then negotiate TLS and authenticate the server.",
        nodes,
        [0, 2],
      ),
      scene(
        "Send the request",
        "The browser sends an encrypted HTTP GET. Transport data is carried across IP networks in packets.",
        nodes,
        [0, 2],
      ),
      scene(
        `Receive ${status}`,
        response
          ? "The server is reachable and returns a response indicating that it did not find the requested resource."
          : "The browser receives a successful status and can process the response body.",
        [
          ["Client", "Browser"],
          ["HTTP status", status],
          ["Destination", "Web server"],
        ],
        [1],
      ),
    ];
  },
  notes: [
    [
      "Naming, transport, and application",
      "DNS supplies addresses. IP routes packets. TCP provides reliable ordered bytes for this HTTP/2 example, while TLS protects and authenticates the connection. HTTP gives the message its meaning.",
    ],
    [
      "Common alternate paths",
      "A cached answer may eliminate a DNS request. Connection reuse may eliminate a new handshake. HTTP/3 uses QUIC over UDP, and applications can issue many requests to assemble one page.",
    ],
  ],
  source: [
    "MDN HTTP overview",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview",
  ],
};
