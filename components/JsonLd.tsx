/* Structured data for search engines. `<` is escaped so text in the data
   can never close the script tag early (as the Next.js docs advise). */
const JsonLd = ({ data }: { data: object }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    }}
  />
);

export default JsonLd;
