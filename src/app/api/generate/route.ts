import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
const openai = new OpenAI({ apiKey: process.env.DEEPSEEK_API_KEY || 'sk-48987c1a1dc246ecb1b52a01647e8b16', baseURL: process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com/v1' })
export async function POST(request: NextRequest) {
  try {
    const { catalog, segment, aovGoal, margin, seasonal } = await request.json()
    if (!catalog) return NextResponse.json({ error: 'Product catalog required' }, { status: 400 })
    const completion = await openai.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'system', content: 'You are an expert e-commerce merchandising strategist. Generate optimized product bundle recommendations with pricing, rationale, and expected performance.' },
        { role: 'user', content: `Generate product bundle recommendations.\n\nProduct Catalog:\n${catalog}\n\nTarget Segment: ${segment || 'General'}\nAOV Goal: ${aovGoal || 'Increase average order value'}\nMargin Requirement: ${margin || '30% minimum'}\nSeasonal Context: ${seasonal || 'Year-round'}\n\nProvide:\n1. Bundle groupings with rationale\n2. Pricing strategy for each bundle\n3. Cross-sell and upsell recommendations\n4. Bundle names and descriptions\n5. Expected margin calculations\n6. Projected impact on AOV` }],
      temperature: 0.7, max_tokens: 2500,
    })
    const response = completion.choices[0]?.message?.content
    if (!response) return NextResponse.json({ error: 'No response' }, { status: 500 })
    return NextResponse.json({ output: response })
  } catch (error) { return NextResponse.json({ error: 'Failed' }, { status: 500 }) }
}
