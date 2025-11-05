import { useEffect, useState } from 'react';
import './App.css';
import { GetMFData, GetMFScheme } from './components/FetchData';
import { FundsTable } from './components/MutualFunds';
import { FundsDetailsTable } from './components/FundsDetails';

function App() {
	const [funds, setFunds] = useState(0)
	const [fundData, setFundData] = useState({})
	const [activeTab, setActiveTab] = useState(true);
	const [isSelected, Select] = useState({});

	useEffect(() => {
		GetMFScheme(setFunds);
		const useFunds = JSON.parse(localStorage.getItem('selectedFunds')) || {};
		Select(useFunds)
		GetMFData(Object.keys(useFunds), setFundData);
	}, [])

	return (
		<div>
			<div>
				<button onClick={() => { setActiveTab(true) }}>All MutualFunds</button>
				<button onClick={() => { setActiveTab(false) }}>My MutualFunds</button>
			</div>
			{(activeTab) && (<div>
				{funds ? FundsTable(funds, isSelected, Select, fundData, setFundData) : "Loading..."}
			</div>)}
			{(!activeTab) && (<div>
				{FundsDetailsTable(funds, isSelected, fundData)}
			</div>)}
		</div>
	);
}

export default App;
