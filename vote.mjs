export const choices = ['1С', 'Go Backend', 'FDE / Webmaster', 'IT-темка', 'Менторинг', 'Дегустатор пива']
export const url = 'https://strawpoll.com/r/swG7tMbH'

export function readCounts(html) {
  const rows = new Map()
  for (const [, name, count] of html.matchAll(/<span class="bar-name[^"]*">([\s\S]*?)<\/span>[\s\S]*?<span class="bar-count[^"]*">([^<]+)<\/span>/g)) {
    rows.set(name.replace(/<[^>]*>/g, '').trim(), Number.parseInt(count.replace(/[,\s]/g, ''), 10))
  }
  if (!rows.size && /No responses yet|No votes yet|Ответов пока нет/i.test(html))
    return choices.map(() => 0)
  const counts = choices.map(name => rows.get(name))
  if (rows.size !== choices.length || !counts.every(n => Number.isSafeInteger(n) && n >= 0))
    throw Error('Unknown StrawPoll format')
  return counts
}

export function leaders(counts) {
  const max = Math.max(...counts)
  return max ? choices.filter((_, i) => counts[i] === max) : []
}
