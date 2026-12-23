import { pipeline } from '@huggingface/transformers'

type ChatMessage = { role: 'user' | 'assistant'; content: string }
type ProgressHandler = (message: string) => void

const MODEL_ID = 'HuggingFaceTB/SmolLM2-135M-Instruct'
let generator: any = null
let loadingPromise: Promise<void> | null = null

async function getGenerator(onProgress?: ProgressHandler) {
  if (generator) return generator
  if (!loadingPromise) {
    onProgress?.('Downloading the lightweight AI model…')
    loadingPromise = pipeline('text-generation', MODEL_ID, {
      dtype: 'q4',
      device: 'wasm',
      progress_callback: (progress: any) => {
        const status = typeof progress?.status === 'string' ? progress.status : 'Preparing model'
        const file = typeof progress?.file === 'string' ? progress.file : ''
        const percent = typeof progress?.progress === 'number' ? ' ' + Math.round(progress.progress) + '%' : ''
        onProgress?.(status + (file ? ': ' + file : '') + percent)
      },
    }).then((loaded) => { generator = loaded }).catch((error) => {
      loadingPromise = null
      throw error
    })
  }
  await loadingPromise
  return generator
}

export async function generateWaynovaResponse(conversation: ChatMessage[], onProgress?: ProgressHandler): Promise<string> {
  const model = await getGenerator(onProgress)
  onProgress?.('WAYNOVA is thinking…')
  const messages = [
    { role: 'system' as const, content: 'You are WAYNOVA, a helpful and thoughtful personal AI assistant. Be clear, accurate, friendly, and concise. If unsure, say so. You run locally in the browser and do not have live web access or private-file access unless the user shares content in chat.' },
    ...conversation.slice(-10),
  ]
  const output = await model(messages, { max_new_tokens: 128, do_sample: true, temperature: 0.7, top_p: 0.9, repetition_penalty: 1.08 })
  const generated = output?.[0]?.generated_text
  if (Array.isArray(generated)) {
    const lastMessage = generated[generated.length - 1]
    const answer = typeof lastMessage?.content === 'string' ? lastMessage.content.trim() : ''
    if (answer) return answer
  }
  if (typeof generated === 'string' && generated.trim()) return generated.trim()
  throw new Error('The local model returned an empty response.')
}
