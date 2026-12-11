import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

export const draftFollowUp = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ prospect_id: z.uuid(), lang: z.enum(['fr', 'en']) }))
  .handler(async ({ data, context }) => {
    const { supabase } = context;
    const [p, q, ws] = await Promise.all([
      supabase.from('prospects').select('name,company,status,follow_up,notes,workspace_id').eq('id', data.prospect_id).single(),
      supabase.from('quotes').select('title,amount,status,sent_at').eq('prospect_id', data.prospect_id).order('sent_at', { ascending: false }).limit(3),
      supabase.from('interactions').select('kind,content,created_at').eq('prospect_id', data.prospect_id).eq('kind', 'note').order('created_at', { ascending: false }).limit(5),
    ]);
    if (p.error || !p.data) throw new Error('Prospect introuvable.');
    const w = await supabase.from('workspaces').select('name').eq('id', p.data.workspace_id).single();
    if (q.error || ws.error || w.error) throw new Error('incomplete');
    const facts = {
      sender_company: w.data?.name ?? '',
      prospect: { name: p.data.name, company: p.data.company, status: p.data.status, notes: p.data.notes },
      quotes: q.data ?? [],
      recent_interactions: (ws.data ?? []).map(i => i.content),
    };
    const { streamResponse, GatewayError } = await import('@lovable.dev/ai-gateway');
    const language = data.lang === 'fr' ? 'French' : 'English';
    try {
      const stream = await streamResponse({
        model: 'openai/gpt-6-astra',
        instructions: `You write short, polite, professional sales follow-up emails in ${language}. Use only the facts provided; never invent prices, dates or promises. Amounts are in euros. Output: first line "Subject: ..." (translated), blank line, then the email body signed with the sender company name. No placeholders in brackets.`,
        input: [{ role: 'user', content: `Facts (JSON):\n${JSON.stringify(facts)}` }],
      });
      let text = '';
      for await (const ev of stream) if (ev.type === 'response.output_text.delta') text += ev.delta;
      text = text.trim();
      if (!text) throw new Error('empty');
      const m = text.match(/^(?:Subject|Objet)\s*:\s*(.+)\n+([\s\S]*)$/i);
      return { subject: m?.[1]?.trim() ?? '', body: (m?.[2] ?? text).trim() };
    } catch (e) {
      if (e instanceof GatewayError) console.error('AI draft failed', e.code, e.ids);
      throw new Error('Génération impossible.');
    }
  });

export const classifyProspect = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ prospect_id: z.uuid(), lang: z.enum(['fr', 'en']) }))
  .handler(async ({ data, context }) => {
    const { supabase } = context;
    const [p, q] = await Promise.all([
      supabase.from('prospects').select('name,company,email,phone,status,follow_up,notes').eq('id', data.prospect_id).single(),
      supabase.from('quotes').select('title,amount,status,sent_at').eq('prospect_id', data.prospect_id).order('sent_at', { ascending: false }).limit(5),
    ]);
    if (p.error || !p.data || q.error) throw new Error('incomplete');
    const { streamResponse, GatewayError } = await import('@lovable.dev/ai-gateway');
    const language = data.lang === 'fr' ? 'French' : 'English';
    try {
      const stream = await streamResponse({
        model: 'openai/gpt-6-astra',
        instructions: `You prioritise sales prospects for a small business. Today is ${new Date().toISOString().slice(0, 10)}. Use only the facts given. Priority "high": strong buying signals, large or pending quotes, imminent follow-up. "low": little information or weak interest. Otherwise "medium". Write the reason in ${language}, one sentence, max 160 characters.`,
        input: [{ role: 'user', content: `Prospect facts (JSON, amounts in euros):\n${JSON.stringify({ prospect: p.data, quotes: q.data ?? [] })}` }],
        text: { format: { type: 'json_schema', name: 'priority', strict: true, schema: { type: 'object', additionalProperties: false, required: ['priority', 'reason'], properties: { priority: { type: 'string', enum: ['high', 'medium', 'low'] }, reason: { type: 'string' } } } } },
      });
      let text = '';
      for await (const ev of stream) if (ev.type === 'response.output_text.delta') text += ev.delta;
      const out = z.object({ priority: z.enum(['high', 'medium', 'low']), reason: z.string().min(1) }).parse(JSON.parse(text));
      const reason = out.reason.trim().slice(0, 240);
      const up = await supabase.from('prospects').update({ ai_priority: out.priority, ai_priority_reason: reason }).eq('id', data.prospect_id);
      if (up.error) throw new Error('save');
      return { priority: out.priority, reason };
    } catch (e) {
      if (e instanceof GatewayError) console.error('AI priority failed', e.code, e.ids);
      throw new Error('Classement impossible.');
    }
  });
