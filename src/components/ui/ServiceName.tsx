type ServiceNameProps = {
  name: string;
  leadingClassName: string;
  trailingClassName: string;
};

/**
 * Renders a service wordmark with its brand word and service word in different
 * colours. Only the text is affected; the heading keeps its own styling.
 */
export default function ServiceName({
  name,
  leadingClassName,
  trailingClassName,
}: ServiceNameProps) {
  const [leading, ...trailing] = name.trim().split(/\s+/);

  return (
    <>
      <span className={leadingClassName}>{leading}</span>
      {trailing.length ? " " : null}
      {trailing.length ? (
        <span className={trailingClassName}>{trailing.join(" ")}</span>
      ) : null}
    </>
  );
}
