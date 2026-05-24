export default function BrandHighlight({ text, className = '' }) {
  const parts = text.split(/(Ashapura)/gi)

  return (
    <span className={className}>
      {parts.map((part, index) =>
        part.toLowerCase() === 'ashapura' ? (
          <span key={`${part}-${index}`} className="brand-highlight">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </span>
  )
}
