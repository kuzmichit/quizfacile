
import React from "react";
import {Question} from 'Question';

class App extends React.Component {
  render() {
    const name = 'Kuzia';
    return (
      <>
        <h1>
          Hello {name}
        </h1>
        <Question/>
      </>
    );
  }
}

export default App;
