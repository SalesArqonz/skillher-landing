/** Phone (`tel`) or email (`mailto`) link that never breaks mid-number. */
export default function ContactLink({ type, value }) {
  const target = type === 'tel' ? value.replace(/[^\d+]/g, '') : value
  return (
    <a href={`${type}:${target}`} className="font-bold whitespace-nowrap underline underline-offset-4 hover:no-underline">
      {value}
    </a>
  )
}
