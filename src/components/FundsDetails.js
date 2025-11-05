import { get1MReturn, get1wReturn, get5YReturn, get1YReturn, get3YReturn, get10YReturn, getMaxReturn } from "../utils";

export function FundsDetailsTable(funds, isSelected, fundData) {
    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>1W</th>
                    <th>1M</th>
                    <th>1Y</th>
                    <th>3Y</th>
                    <th>5Y</th>
                    <th>10Y</th>
                    <th>max</th>
                    <th>start-date</th>
                </tr>
            </thead>

            <tbody>
                {Object.keys(isSelected).map((id) => ((isSelected[id]) && (
                    <tr key={id}>
                        <td>{id}</td>
                        <td>{funds[id].schemeName}</td>
                        <td>{get1wReturn(fundData[id])}</td>
                        <td>{get1MReturn(fundData[id])}</td>
                        <td>{get1YReturn(fundData[id])}</td>
                        <td>{get3YReturn(fundData[id])}</td>
                        <td>{get5YReturn(fundData[id])}</td>
                        <td>{get10YReturn(fundData[id])}</td>
                        <td>{getMaxReturn(fundData[id])}</td>
                        <td>{fundData[id]["start-date"]}</td>
                    </tr>
                )))}
            </tbody>
        </table>
    );
}