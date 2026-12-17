import React from "react";
import repositoryUseCase from './Repository/repositoryUseCase.js';
import {ListQuestions} from './components/ListQuestions/ListQuestions.js';
import Question from "./components/Question/Question.js";
import Quiz from "./components/Quiz/Quiz.js";

// const data = repositoryUseCase.get();

class App extends React.Component {
  
  render() {
    const name = 'Kuzia'; 
    const  tmp = repositoryUseCase.get()
    return (
      <div className='wrapper'>

        <h2>
					User {name}
        </h2>
				<Quiz/>
        {/* <ListQuestions
        questions = {data}/> */}
      </div>
    );
  }
}


// import { useState } from 'react';

// import Header from './components/Header';
// import Home from './components/Home';
// import Quiz from './components/Quiz';
// import Results from './components/Results';
// import Footer from './components/Footer';

// function App() {
//   const [page, setPage] = useState('quiz');

//   return (
//     <>
//       {/* <Header /> */}

//       <main>
//         {/* {page === 'home' && (
//           <Home onStart={() => setPage('quiz')} />
//         )} */}

//         {page === 'quiz' && (
//           <Quiz onFinish={() => setPage('results')} />
//         )}

//         {/* {page === 'results' && (
//           <Results onRestart={() => setPage('home')} />
//         )} */}
//       </main>

//       {/* <Footer /> */}
//     </>
//   );
// }

export default App;
