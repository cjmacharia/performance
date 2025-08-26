import http from 'k6/http'
const BASE_URL = 'http://localhost:8000'

export function login(email, password) {
    const payload  = {
        email: email,
        password: password
    }
    const params = {
        Headers: {
            'Content-Type': 'application/json'
        },
        tags: {name: 'login'}
    }
    return http.post(`${BASE_URL}/auth/login`, JSON.stringify(payload), params)
}

export function createWallet(currency, user_id, token) {
    const payload  = {
        currency: currency,
        user_id: user_id
    }

    const params = {
        Headers: {
            'Content-Type': 'application/json',
            'authorization': `Bearer ${token}`
        },
        tags: {name: 'create_wallet'}
    }
    return http.post(`${BASE_URL}/wallet/create_wallet`, JSON.stringify(payload), params)
}

export function getWallet(sid) {
     const params = {
        Headers: {
            'Content-Type': 'application/json'
        },
        tags: {name: 'get_wallet'}
    }
    return http.get(`${BASE_URL}/wallet/get_wallet?wallet_sid=${sid}`, params)
}

export function depositFunds(sid) {
    const payload = {
    "amount": 300,
    "currency": "usd",
    "payment_method": "Mpesa",
    "transaction_type": "debit",
    "description": "this is from perf"
}

     const params = {
        Headers: {
            'Content-Type': 'application/json'
        },
        tags: {name: 'deposit'}
    }
    return http.post(`${BASE_URL}/wallet/${sid}/transact`,JSON.stringify(payload),params)
}


