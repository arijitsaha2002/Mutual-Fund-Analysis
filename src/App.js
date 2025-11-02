import logo from './logo.svg';
import { useActionState, useEffect, useState } from 'react';
import './App.css';
import { GetMFScheme } from './components/FetchData';
import { FundsTable } from './components/MutualFunds';

function App() {
	const [funds, setFunds] = useState(0)
	const [fundsData, setFundsData] = useState(0)
	useEffect(() => {
		GetMFScheme(setFunds, setFundsData);
	}, [])
	return (
		<div>
			{funds ? FundsTable(funds) : "Loading..."}
		</div>
	);
}

export default App;
