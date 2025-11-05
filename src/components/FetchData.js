import axios from 'axios';

async function GetMF(scheme) {
    const API_URL = `https://api.mfapi.in/mf/${scheme}`;
    return axios.get(API_URL)
}


export async function GetMFData(fundsid, setFundsData) {
    try {
        const promiseArray = fundsid.map(id => GetMF(id));
        const responses = await Promise.all(promiseArray);
        const combinedData = responses.map(response => response.data);
        const transformedObject = combinedData.reduce((acc, currentItem) => {
            acc[currentItem.meta.scheme_code] = currentItem;
            acc[currentItem.meta.scheme_code]["start-date"] = currentItem.data[currentItem.data.length - 1].date;
            acc[currentItem.meta.scheme_code].data = currentItem.data.reduce((emp, ci) => {
                emp[ci.date] = ci.nav;
                return emp;
            }, {})

            return acc;
        }, {});
        setFundsData(prevData => ({
            ...prevData,
            ...transformedObject
        }));
    } catch (err) {
        console.error("Error fetching data:", err);
    }
}

export async function GetMFScheme(setFunds) {
    const API_URL = 'https://api.mfapi.in/mf';
    axios.get(API_URL)
        .then(response => {
            const jsonData = response.data.filter(item => {
                const name = item.schemeName.toUpperCase();
                const isNotNull = item.isinGrowth !== null;
                const isGrowth = name.includes('DIRECT');
                const isNotIDCW = !name.includes('IDCW');
                const isNotBonus = !name.includes('Bonus Option');
                return isNotNull && isGrowth && isNotIDCW && isNotBonus;
            }).reduce((acc, currentItem) => {
                acc[currentItem.schemeCode] = currentItem;
                return acc;
            }, {});

            setFunds(jsonData);
        })
        .catch(error => {
            console.error('There was an error!', error);
        });
}