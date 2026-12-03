import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import Diagram from "./Diagram";

const components: Components = {
  div: (props) => {
    const { node, ...rest } = props;
    void node;
    const name = (rest as Record<string, unknown>)["data-diagram"];
    if (typeof name === "string") return <Diagram name={name} />;
    return <div {...rest} />;
  },
};

export default function Markdown({ source }: { source: string }) {
  return (
    <div className="prose">
      <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeRaw, rehypeSlug, rehypeKatex]} components={components}>
        {source}
      </ReactMarkdown>
    </div>
  );
}
