import ReactMarkdown from "react-markdown";
import { useState } from "react";
import post from "../posts/react-performance.md?raw";
import FadeIn from "./FadeIn";

export default function Blog() {
  const [content, setContent] = useState(post);

  return (
    <section>
    <FadeIn>
    
      <div className="container">
        <h2>Blog</h2>
        <div className="blog-card">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      </div>
    </FadeIn>
    </section>
  );
}