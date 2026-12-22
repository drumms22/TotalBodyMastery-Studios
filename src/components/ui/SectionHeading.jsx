export default function SectionHeading({ parts }) {
  return (
    <h2 data-reveal>
      {parts.map((part) =>
        part.accent ? (
          <span className="title-accent" key={part.text}>
            {part.text}
          </span>
        ) : (
          part.text
        ),
      )}
    </h2>
  )
}
