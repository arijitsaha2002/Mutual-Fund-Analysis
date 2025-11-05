import { GetMFData } from "./FetchData";

export function FundsTable(funds, isSelected, Select, fundData, setFundData) {
    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Select</th>
                </tr>
            </thead>

            <tbody>
                {Object.values(funds).map((fund) => (
                    <tr key={fund.schemeCode}>
                        <td>{fund.schemeCode}</td>
                        <td>{fund.schemeName}</td>
                        <td> <input type="checkbox"
                            checked={!!isSelected[fund.schemeCode]}
                            onChange={
                                () => {
                                    const fundId = fund.schemeCode;
                                    let prev = isSelected;
                                    const prevValue = !!isSelected[fund.schemeCode]
                                    Select(previousData => ({
                                        ...previousData,
                                        [fundId]: !prevValue
                                    }))
                                    prev[fundId] = !prevValue
                                    localStorage.setItem('selectedFunds', JSON.stringify(prev))
                                    if (!(fundId in fundData)) {
                                        GetMFData([fundId], setFundData);
                                    }
                                }
                            } /> </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}