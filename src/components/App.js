import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import note from "../notes";

function App() {
  return (
    <div>
      <Header />
      {note.map((content) => {
        return (
          <Note
            key={content.key}
            title={content.title}
            content={content.content}
          />
        );
      })}
      <Footer />
    </div>
  );
}

export default App;
