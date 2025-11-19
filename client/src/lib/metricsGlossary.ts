// k6 Metrics Glossary - Explanations for performance testing terms

export const metricsGlossary = {
  // Summary Card Metrics
  testDuration: {
    title: "Test Duration",
    description: "The total time your performance test ran, from start to finish. Longer tests provide more reliable data by accounting for system variations over time."
  },
  
  virtualUsers: {
    title: "Virtual Users (VUs)",
    description: "The number of simulated users making requests to your system. Peak VUs shows the maximum concurrent users during the test, while average VUs indicates the typical load."
  },
  
  totalRequests: {
    title: "Total Requests",
    description: "The total number of HTTP requests sent during the test. Request rate (req/s) shows how many requests were sent per second on average."
  },
  
  successRate: {
    title: "Success Rate",
    description: "The percentage of requests that completed successfully without errors. A high success rate (>99%) indicates your system handled the load well."
  },
  
  // Chart Metrics
  responseTime: {
    title: "Response Time Distribution",
    description: "Shows how quickly your server responds to requests over time. Lower percentiles (p50) represent typical response times, while higher percentiles (p99) show worst-case scenarios.",
    percentiles: {
      p50: "Median - 50% of requests were faster than this",
      p90: "90th percentile - 90% of requests were faster than this",
      p95: "95th percentile - 95% of requests were faster than this",
      p99: "99th percentile - Only 1% of requests were slower than this (worst-case)"
    }
  },
  
  requestRate: {
    title: "Request Rate",
    description: "Shows the throughput of your system - how many requests per second (req/s) your server processed over time. Higher is generally better, indicating your system can handle more load."
  },
  
  virtualUsersOverTime: {
    title: "Virtual Users Over Time",
    description: "Shows how the number of concurrent users changed during the test. This helps you understand the load pattern and correlate performance with user count."
  },
  
  errorRate: {
    title: "Success vs Error Rate",
    description: "Compares successful requests to failed ones over time. Errors include timeouts, 4xx/5xx HTTP status codes, and connection failures. Spikes in errors indicate when your system struggled."
  },
  
  // HTTP Metrics Table
  httpMetrics: {
    http_req_duration: {
      name: "Total Request Duration",
      description: "The total time from sending a request to receiving the complete response. This includes all network time and server processing."
    },
    http_req_waiting: {
      name: "Waiting Time (TTFB)",
      description: "Time to First Byte - how long until the server starts sending a response. This primarily measures server processing time."
    },
    http_req_connecting: {
      name: "Connection Time",
      description: "Time spent establishing a TCP connection to the server. High values may indicate network issues or server connection limits."
    },
    http_req_sending: {
      name: "Request Sending Time",
      description: "Time spent sending the HTTP request to the server. Usually very small unless you're uploading large payloads."
    },
    http_req_receiving: {
      name: "Response Receiving Time",
      description: "Time spent downloading the response from the server. Large responses will increase this metric."
    },
    http_req_blocked: {
      name: "Blocked Time",
      description: "Time spent waiting for an available TCP connection slot. High values indicate connection pool exhaustion."
    },
    http_req_tls_handshaking: {
      name: "TLS Handshake Time",
      description: "Time spent on SSL/TLS negotiation for HTTPS connections. Only relevant for encrypted connections."
    }
  },
  
  // Statistical Terms
  statistics: {
    min: "The fastest/lowest value recorded during the test",
    max: "The slowest/highest value recorded during the test",
    avg: "The average (mean) value across all measurements",
    med: "The median value - the middle point where 50% are faster and 50% are slower"
  }
};
