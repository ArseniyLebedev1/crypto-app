import {cryptoData, cryptoAssets} from "./data"

const fakeFetchCrypto = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(cryptoData)
        }, 2000);
    })
}

const fetchAssets = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(cryptoAssets)
        }, 2000);
    })
}

export {fakeFetchCrypto, fetchAssets}