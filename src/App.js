import logo from './logo.svg';
import { useActionState, useEffect, useState } from 'react';
import './App.css';
import { GetMFScheme } from './components/FetchData';
import { FundsTable } from './components/MutualFunds';

function App() {
	const [funds, setFunds] = useState(0)
	const [activeTab, setActiveTab] = useState(true);
	const [isSelected, Select] = useState({});

	useEffect(() => {
		GetMFScheme(setFunds, setFunds);
		const useFunds = JSON.parse(localStorage.getItem('selectedFunds')) || {};
		Select(useFunds)
	}, [])

	return (
		<div>
			<div>
				<button onClick={() => { setActiveTab(true) }}>All MutualFunds</button>
				<button onClick={() => { setActiveTab(false) }}>My MutualFunds</button>
			</div>
			{(activeTab) && (<div>
				{funds ? FundsTable(funds, isSelected, Select) : "Loading..."}
			</div>)}
			{(!activeTab) && (<div>
				My PortFolio
			</div>)}
		</div>
	);
}

export default App;
