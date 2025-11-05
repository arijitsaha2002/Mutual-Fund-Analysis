function getReturn(prev, now, years) {
    console.log(prev, now)
    const finalValue = parseFloat(now);
    const initialValue = parseFloat(prev);
    const timePeriod = parseFloat(years);
    const ratio = finalValue / initialValue;
    const exponent = 1 / timePeriod;
    const cagr = (Math.pow(ratio, exponent) - 1) * 100;
    return `${cagr.toFixed(2)}%`
}

function getDateInFormat(date) {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
}

function getPreviousAvailableDate(data, date) {
    const parts = data["start-date"].split('-');
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const year = parseInt(parts[2], 10);
    const dateObject = new Date(year, month - 1, day);
    if (dateObject > date) {
        return "NA";
    }

    while (!(getDateInFormat(date) in data.data)) {
        date.setDate(date.getDate() - 1);
    }
    return data.data[getDateInFormat(date)]
}


export function get1wReturn(data) {
    const today = new Date();
    const prevDay = new Date();
    prevDay.setHours(prevDay.getHours() - 7 * 24);
    return getReturn(
        getPreviousAvailableDate(data, prevDay),
        getPreviousAvailableDate(data, today),
        1
    );
}

export function get1MReturn(data) {
    const today = new Date();
    const prevDay = new Date();
    prevDay.setMonth(prevDay.getMonth() - 1);
    return getReturn(
        getPreviousAvailableDate(data, prevDay),
        getPreviousAvailableDate(data, today),
        1
    );
}

export function get1YReturn(data) {
    const today = new Date();
    const prevDay = new Date();
    prevDay.setFullYear(prevDay.getFullYear() - 1);
    return getReturn(
        getPreviousAvailableDate(data, prevDay),
        getPreviousAvailableDate(data, today),
        1
    );
}

export function get3YReturn(data) {
    const today = new Date();
    const prevDay = new Date();
    prevDay.setFullYear(today.getFullYear() - 3);
    return getReturn(
        getPreviousAvailableDate(data, prevDay),
        getPreviousAvailableDate(data, today),
        3
    );
}


export function get5YReturn(data) {
    const today = new Date();
    const prevDay = new Date();
    prevDay.setFullYear(today.getFullYear() - 5);
    return getReturn(
        getPreviousAvailableDate(data, prevDay),
        getPreviousAvailableDate(data, today),
        5
    );
}

export function get10YReturn(data) {
    const today = new Date();
    const prevDay = new Date();
    prevDay.setFullYear(today.getFullYear() - 10);
    return getReturn(
        getPreviousAvailableDate(data, prevDay),
        getPreviousAvailableDate(data, today),
        10
    );
}

export function getMaxReturn(data) {
    const today = new Date();
    return getReturn(
        data.data[data["start-date"]],
        getPreviousAvailableDate(data, today),
        (today.getFullYear() - parseInt(data["start-date"].split("-")[2]))
    );
}