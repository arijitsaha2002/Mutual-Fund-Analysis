import axios from 'axios';

async function GetMF(scheme) {
    const API_URL = `https://api.mfapi.in/mf/${scheme}?startDate=2024-01-01&endDate=2024-02-02`;
    return axios.get(API_URL)
}


export async function GetAllMF(fundsid, setFundsData) {
    try {
        const promiseArray = fundsid.map(id => GetMF(id));
        const responses = await Promise.all(promiseArray);
        const combinedData = responses.map(response => response.data);
        const transformedObject = combinedData.reduce((acc, currentItem) => {
            acc[currentItem.meta.scheme_code] = currentItem;
            return acc;
        }, {});
        console.log(transformedObject);
        setFundsData(transformedObject);
    } catch (err) {
        console.error("Error fetching data:", err);
    }
}

export async function GetMFScheme(setFunds, setFundsData) {
    const API_URL = 'https://api.mfapi.in/mf';
    // const API_URL = 'https://api.mfapi.in/mf?limit=18000&offset=2';
    axios.get(API_URL)
        .then(response => {
            const jsonData = response.data.filter(item => {
                const name = item.schemeName.toUpperCase();
                const isNotNull = item.isinGrowth !== null;
                const isGrowth = name.includes('DIRECT');
                const isNotIDCW = !name.includes('IDCW');
                const isNotBonus = !name.includes('Bonus Option');
                return isNotNull && isGrowth && isNotIDCW && isNotBonus;
            });
            setFunds(jsonData);
            // GetAllMF(jsonData.map(fund => fund.schemeCode), setFundsData);
        })
        .catch(error => {
            console.error('There was an error!', error);
        });
}