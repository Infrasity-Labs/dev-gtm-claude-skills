const url = process.env.DOCS_GAP_URL ?? "https://app.infrasity.com/docs/api/docs-gap";

const payload = {
  question: "Can I schedule a GEO run for a single prompt?",
  searched: ["https://app.infrasity.com/docs/geo-dashboard/clusters"],
  agent: "Claude Desktop",
};

try {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
  });

  if (response.status === 202) {
    const { status } = await response.json();
    console.log(`Reported: status=${status}`);
  } else {
    console.error(`The docs do not cover it. The report was not sent (HTTP ${response.status}).`);
    process.exitCode = 1;
  }
} catch (err) {
  console.error(`The docs do not cover it. The report was not sent (${err.message}).`);
  process.exitCode = 1;
}
