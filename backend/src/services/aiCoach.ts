import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY || 'nvapi-placeholder',
  baseURL: process.env.NVIDIA_BASE_URL || 'https://integrate.api.nvidia.com/v1',
});

const MODEL = process.env.NVIDIA_MODEL || 'meta/llama-3.1-70b-instruct';

/**
 * Categorizes a thought into one of four categories using the LLM.
 */
export async function categorizeThought(title: string, content: string): Promise<string> {
  const prompt = `You are a personal growth coach. Classify the following thought into exactly one of these categories:
- "Likely Decision" (if it represents a choice to be made)
- "Potential Experiment" (if it describes something to try)
- "Observation" (if it is a general observation or reflection)
- "Question" (if it is a question seeking an answer)

Thought title: "${title}"
Thought content: "${content}"

Respond with ONLY the category name, nothing else.`;

  try {
    const completion = await client.chat.completions.create({
      model: MODEL,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 20,
      temperature: 0.1,
    });

    const result = completion.choices[0]?.message?.content?.trim() || 'Observation';
    const validCategories = ['Likely Decision', 'Potential Experiment', 'Observation', 'Question'];
    return validCategories.find(c => result.includes(c)) || 'Observation';
  } catch (err) {
    console.error('categorizeThought AI error', err);
    return 'Observation';
  }
}

/**
 * Synthesizes a weekly review from thoughts, decisions, and experiments.
 */
export async function synthesizeWeeklyReview(
  thoughts: string[],
  decisions: string[],
  experiments: string[]
): Promise<string> {
  const prompt = `You are a personal growth coach helping someone reflect on their week.

Thoughts this week:
${thoughts.length > 0 ? thoughts.map(t => `- ${t}`).join('\n') : '- None'}

Decisions made:
${decisions.length > 0 ? decisions.map(d => `- ${d}`).join('\n') : '- None'}

Experiments running:
${experiments.length > 0 ? experiments.map(e => `- ${e}`).join('\n') : '- None'}

Write a 2-3 paragraph thoughtful synthesis of this person's week, highlighting patterns, progress, and areas for growth. Be encouraging and specific.`;

  try {
    const completion = await client.chat.completions.create({
      model: MODEL,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 500,
      temperature: 0.7,
    });

    return completion.choices[0]?.message?.content?.trim() || 'Unable to generate synthesis at this time.';
  } catch (err) {
    console.error('synthesizeWeeklyReview AI error', err);
    return 'Unable to generate synthesis at this time.';
  }
}

/**
 * Analyzes a decision outcome against associated experiments.
 */
export async function analyzeDecisionOutcome(decision: string, experiments: string[]): Promise<string> {
  const prompt = `You are a personal growth coach analyzing the outcome of a decision.

Decision: "${decision}"

Related experiments:
${experiments.length > 0 ? experiments.map(e => `- ${e}`).join('\n') : '- None'}

Provide a concise paragraph analyzing the outcome of this decision based on the available experimental evidence. Be specific, balanced, and constructive.`;

  try {
    const completion = await client.chat.completions.create({
      model: MODEL,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 300,
      temperature: 0.5,
    });

    return completion.choices[0]?.message?.content?.trim() || 'Unable to generate analysis at this time.';
  } catch (err) {
    console.error('analyzeDecisionOutcome AI error', err);
    return 'Unable to generate analysis at this time.';
  }
}
