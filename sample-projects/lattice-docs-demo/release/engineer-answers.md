# Engineer answers pasted from Slack (sample data)

Ticket 4: "Migration timed out after 30s, where do I change the timeout?"
Engineer answer: "the default is 30s. you can change it in lattice.yaml with apply.timeout, something like 10m. before rc1 the setting was ignored for long statements I think? not sure. CI users hit this a lot, hm."

Ticket 8: "Is there a docker image? Docs say download binary only."
Engineer answer: "yes ghcr.io/lattice-demo/lattice, official since #515. mount your migrations dir. we should add an arm64 tag too, not sure if that is done. ping me if it breaks. hi btw, the customer was Dana from Acme Corp (dana@acme.example)."
