
import { check, sleep } from 'k6'
import { login } from '../modules/apiclient.js'
import { depositFlow } from '../flows/newWalletDeposit.flow.js'

export const options = {
    stages: [
        {duration: '10s', target: 2},
    ],
    thresholds: {
    'http_req_duration{name:login}': ['p(95)<500'],
    'http_req_duration{name:create_wallet}': ['p(95)<500'],
    'http_req_duration{name:deposit}': ['p(95)<500'],
    'http_req_duration': ['avg<300'],
    'checks{name:get_wallet}': ['rate>0.99'],
    'checks{name:create_wallet}': ['rate>0.99'],
    'checks{name:deposit}': ['rate>0.99'],
    'checks': ['rate>0.99'],
    'http_req_failed': ['rate<0.01'],
    'group_duration{group::transaction_flow}': ['p(95)<800'], 
  },
}

export default function () {
    const loginRes = login("james1133@gmail.com", "pass")
    depositFlow()
  }

