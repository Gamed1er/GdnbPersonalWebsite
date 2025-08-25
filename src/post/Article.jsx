// src/post/Article.jsx
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import style from './Article.module.css';

function Article({content }) {
  return (
    <>
      <div className={style.article}>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {content}
        </ReactMarkdown>
      </div>
    </>
  );
}

export default Article;
