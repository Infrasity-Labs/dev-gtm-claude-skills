import json,urllib.parse,urllib.request,time,sys
Q=["GEO","AEO","AI visibility","citation rate","share of voice","brand mention","AI Overview","LLMO","generative engine optimization","answer engine optimization","visibility score","mention rate","competitor tracking","rank tracking","prompt tracking","topic cluster","content gap","stale content","content decay","freshness","quickstart","getting started","how do I connect Claude","MCP server","MCP tools","connect GA4","google analytics","search console","sitemap","llms.txt","robots.txt","schema markup","audit","AI crawler","agent traffic","API key","SOW","statement of work","marketing report","MIS report","UTM","Slack alerts","export CSV","reddit","listicle","backlinks","sentiment","team members invite","delete account","pricing","dry run","Site can't be reached","Something went wrong","403","timeout","OAuth","revoke access","onboarding wizard","sign up","scan health","low data","within noise","margin of error","docs gap","changelog","release notes","what changed","Perplexity","ChatGPT","Gemini","Copilot","Grok","Docs compare","citation check","benchmark"]
out={}
for q in Q:
    u="https://app.infrasity.com/docs/api/search?query="+urllib.parse.quote(q)
    try:
        r=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"docs-search-tuning-audit"}),timeout=30))
    except Exception as e:
        r=[{"err":str(e)}]
    out[q]=r; time.sleep(0.4)
json.dump(out,open("raw_search_2026-12-31.json","w"),indent=1)
