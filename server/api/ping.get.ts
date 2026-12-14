export default defineEventHandler(() => {
  const now = new Date()
  console.log(`[ping] istek geldi: ${now.toISOString()}`)
  return {
    message: 'Geldi',
    date: now.toISOString(),
  }
})
