export function FundsTable(funds) {
    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                </tr>
            </thead>

            <tbody>
                {funds.map((fund) => (
                    // 🚨 Key Prop is CRITICAL: Use a unique identifier for each row
                    <tr key={fund.schemeCode}>
                        <td>{fund.schemeCode}</td>
                        <td>{fund.schemeName}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}