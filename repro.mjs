import rehypeExpressiveCode from "rehype-expressive-code";
import rehypeParse from "rehype-parse";
import rehypeStringify from "rehype-stringify";
import { unified } from "unified";

const result = await unified()
  .use(rehypeParse, { fragment: true })
  .use(rehypeExpressiveCode)
  .use(rehypeStringify)
  .process("<pre><code>foo</code></pre>");

console.log(result.toString());
