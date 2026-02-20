export default async function main(ctx) {
  ctx.log('Starting OEE Quick Check...');

  // List available tools
  const tools = await ctx.mcp.listTools();
  ctx.log(`Found ${tools.length} MCP tools available`);

  // Get OEE data
  const oee = await ctx.mcp.call('factory_get_latest_oee');
  ctx.log('OEE data received');

  // Analyze with LLM
  const analysis = await ctx.llm.chat(
    `Briefly analyze this OEE data (2-3 sentences): ${JSON.stringify(oee)}`
  );
  ctx.log(analysis);

  // Store result
  await ctx.storage.set('last_check', {
    timestamp: new Date().toISOString(),
    oee,
    analysis,
  });

  return { analysis, toolCount: tools.length };
}
